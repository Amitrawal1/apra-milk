const Subscription = require("../models/Subscription");

// Create Subscription
exports.createSubscription = async (req, res) => {
  try {
    const { productId, fixedQuantity } = req.body;

    const subscription = new Subscription({
      user: req.user._id,   // logged-in user
      product: productId,
      fixedQuantity,
    });

    await subscription.save();

    res.status(201).json({
      message: "Subscription created successfully",
      subscription,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get My Subscriptions
exports.getMySubscriptions = async (req, res) => {
  try {
    const subscriptions = await Subscription.find({ user: req.user._id })
      .populate("product");

    res.status(200).json(subscriptions);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
