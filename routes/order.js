const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const auth = require('../middleware/auth');

// place order
router.post('/', auth, async (req, res) => {
    try {
        const { items, totalAmount, address } = req.body;

        // simple validation
        if (!items || items.length === 0) {
            return res.status(400).json({ msg: 'No items in order' });
        }

        const newOrder = new Order({
            user: req.user.id,
            items,
            totalAmount,
            address
        });

        const order = await newOrder.save();
        res.json(order);
    } catch (err) {
        console.log(err);
        res.status(500).json({ msg: 'Server error' });
    }
});

// get user orders
router.get('/myorders', auth, async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user.id }).sort({ orderDate: -1 });
        res.json(orders);
    } catch (err) {
        console.log(err);
        res.status(500).json({ msg: 'Server error' });
    }
});

// get single order
router.get('/:id', auth, async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);
        if (!order) {
            return res.status(404).json({ msg: 'Order not found' });
        }
        // make sure user owns this order
        if (order.user.toString() !== req.user.id) {
            return res.status(401).json({ msg: 'Not authorized' });
        }
        res.json(order);
    } catch (err) {
        console.log(err);
        res.status(500).json({ msg: 'Server error' });
    }
});

module.exports = router;
