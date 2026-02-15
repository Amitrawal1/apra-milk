const express = require("express");
const router = express.Router();
const { getTodaySummary } = require("../controllers/deliveryController");
const { getMonthlyBill } = require("../controllers/deliveryController");
const { generateMonthlyInvoice } = require("../controllers/deliveryController");
const { updatePayment } = require("../controllers/deliveryController");
const { getAdminDashboard } = require("../controllers/deliveryController");






const {
  generateTodayDeliveries,
  getTodayDeliveries,
  markDelivered
} = require("../controllers/deliveryController");

const { protect } = require("../middleware/authMiddleware");

router.post("/generate-invoice", protect, generateMonthlyInvoice);
router.put("/payment/:id", protect, updatePayment);
router.get("/admin-dashboard", protect, getAdminDashboard);




// Admin generates deliveries
router.post("/generate", protect, generateTodayDeliveries);

// Staff views today's deliveries
router.get("/today", protect, getTodayDeliveries);

// Admin views today's summary
router.get("/summary", protect, getTodaySummary);

// User views monthly bill
router.get("/monthly-bill", protect, getMonthlyBill);


// Staff marks delivery
router.put("/:id", protect, markDelivered);

module.exports = router;
