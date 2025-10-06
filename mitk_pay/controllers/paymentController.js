const Razorpay = require('razorpay');
const Order = require('/models/Order');

const instance = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
});

exports.createOrder = async (req, res) => {
    try {
        const { amount, userId } = req.body;
        const options = { amount: amount * 100, currency: "INR" };
        const order = await instance.orders.create(options);

        // Save order in DB
        const newOrder = new Order({
            user: userId,
            amount: amount,
            paymentId: order.id,
            status: "Pending"
        });
        await newOrder.save();

        res.json(order);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
