const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');

// submit contact form
router.post('/', async (req, res) => {
    try {
        const { name, email, message } = req.body;

        // basic validation
        if (!name || !email || !message) {
            return res.status(400).json({ msg: 'Please fill all fields' });
        }

        const newContact = new Contact({
            name,
            email,
            message
        });

        await newContact.save();
        res.json({ msg: 'Message sent successfully' });
    } catch (err) {
        console.log(err);
        res.status(500).json({ msg: 'Server error' });
    }
});

module.exports = router;
