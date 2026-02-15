const Subscription = require("../models/Subscription");
const DailyDelivery = require("../models/DailyDelivery");
const Payment = require("../models/Payment");
const User = require("../models/User");

// Generate today's deliveries
exports.generateTodayDeliveries = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Check if already generated
    const alreadyGenerated = await DailyDelivery.findOne({ date: today });

    if (alreadyGenerated) {
      return res.status(400).json({ message: "Deliveries already generated for today" });
    }

    const subscriptions = await Subscription.find({ isActive: true })
      .populate("user product");

    const deliveries = [];

    for (let sub of subscriptions) {

      const isPaused = sub.pauseDates.some(date => {
        const pauseDate = new Date(date);
        pauseDate.setHours(0, 0, 0, 0);
        return pauseDate.getTime() === today.getTime();
      });

      if (!isPaused) {
        deliveries.push({
          subscription: sub._id,
          user: sub.user._id,
          product: sub.product._id,
          date: today,
          fixedQuantity: sub.fixedQuantity
        });
      }
    }

    await DailyDelivery.insertMany(deliveries);

    res.status(201).json({
      message: "Today's deliveries generated successfully",
      total: deliveries.length
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get today's deliveries (for staff)
exports.getTodayDeliveries = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const deliveries = await DailyDelivery.find({ date: today })
      .populate("user product");

    res.status(200).json(deliveries);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// Mark delivery as completed
exports.markDelivered = async (req, res) => {
  try {
    const { id } = req.params;
    const { extraQuantity } = req.body;

    const delivery = await DailyDelivery.findById(id);

    if (!delivery) {
      return res.status(404).json({ message: "Delivery not found" });
    }

    delivery.delivered = true;
    delivery.extraQuantity = extraQuantity || 0;

    await delivery.save();

    res.status(200).json({
      message: "Delivery marked as completed",
      delivery
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get today's summary (Admin)
exports.getTodaySummary = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const deliveries = await DailyDelivery.find({
      date: today,
      delivered: true
    }).populate("product");

    let totalMilk = 0;
    let totalRevenue = 0;

    deliveries.forEach(delivery => {
      const totalQty = delivery.fixedQuantity + delivery.extraQuantity;
      totalMilk += totalQty;
      totalRevenue += totalQty * delivery.product.price;
    });

    res.status(200).json({
      totalDeliveries: deliveries.length,
      totalMilk,
      totalRevenue
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// Get monthly bill for a customer
exports.getMonthlyBill = async (req, res) => {
  try {
    const { userId, year, month } = req.query;

    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0);
    endDate.setHours(23, 59, 59, 999);

    const deliveries = await DailyDelivery.find({
      user: userId,
      delivered: true,
      date: { $gte: startDate, $lte: endDate }
    }).populate("product");

    let totalQuantity = 0;
    let totalAmount = 0;

    deliveries.forEach(delivery => {
      const qty = delivery.fixedQuantity + delivery.extraQuantity;
      totalQuantity += qty;
      totalAmount += qty * delivery.product.price;
    });

    res.status(200).json({
      totalDays: deliveries.length,
      totalQuantity,
      totalAmount
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Generate monthly invoice
exports.generateMonthlyInvoice = async (req, res) => {
  try {
    const { userId, year, month } = req.body;

    // Check if invoice already exists
    const existing = await Payment.findOne({ user: userId, year, month });

    if (existing) {
      return res.status(400).json({ message: "Invoice already generated for this month" });
    }

    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0);
    endDate.setHours(23, 59, 59, 999);

    const deliveries = await DailyDelivery.find({
      user: userId,
      delivered: true,
      date: { $gte: startDate, $lte: endDate }
    }).populate("product");

    let totalAmount = 0;

    deliveries.forEach(delivery => {
      const qty = delivery.fixedQuantity + delivery.extraQuantity;
      totalAmount += qty * delivery.product.price;
    });

    const payment = new Payment({
      user: userId,
      year,
      month,
      totalAmount,
      status: "unpaid"
    });

    await payment.save();

    res.status(201).json({
      message: "Monthly invoice generated",
      payment
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update payment (mark paid or partial)
exports.updatePayment = async (req, res) => {
  try {
    const { id } = req.params;
    const { paidAmount, status } = req.body;

    const payment = await Payment.findById(id);

    if (!payment) {
      return res.status(404).json({ message: "Payment not found" });
    }

    payment.paidAmount = paidAmount || 0;
    payment.status = status || "partial";

    if (payment.paidAmount >= payment.totalAmount) {
      payment.status = "paid";
      payment.paymentDate = new Date();
    }

    await payment.save();

    res.status(200).json({
      message: "Payment updated",
      payment
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Admin Dashboard Overview
exports.getAdminDashboard = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const currentYear = today.getFullYear();
    const currentMonth = today.getMonth() + 1;

    // Total customers
    const totalCustomers = await User.countDocuments({ role: "customer" });

    // Active subscriptions
    const activeSubscriptions = await Subscription.countDocuments({ isActive: true });

    // Today revenue
    const todayDeliveries = await DailyDelivery.find({
      date: today,
      delivered: true
    }).populate("product");

    let todayRevenue = 0;
    todayDeliveries.forEach(delivery => {
      const qty = delivery.fixedQuantity + delivery.extraQuantity;
      todayRevenue += qty * delivery.product.price;
    });

    // Monthly revenue from payments
    const monthlyPayments = await Payment.find({
      year: currentYear,
      month: currentMonth
    });

    let monthlyRevenue = 0;
    monthlyPayments.forEach(payment => {
      monthlyRevenue += payment.paidAmount;
    });

    // Pending payments
    const pendingPayments = await Payment.find({
      status: { $ne: "paid" }
    });

    let totalPendingAmount = 0;
    pendingPayments.forEach(payment => {
      totalPendingAmount += (payment.totalAmount - payment.paidAmount);
    });

    res.status(200).json({
      totalCustomers,
      activeSubscriptions,
      todayRevenue,
      monthlyRevenue,
      pendingCustomers: pendingPayments.length,
      totalPendingAmount
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
