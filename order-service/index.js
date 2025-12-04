const express = require('express');
const bodyParser = require('body-parser');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 3004;

const INVENTORY_SERVICE_URL = process.env.INVENTORY_SERVICE_URL || 'http://localhost:3003';
const NOTIFICATION_SERVICE_URL = process.env.NOTIFICATION_SERVICE_URL || 'http://localhost:3005';

app.use(bodyParser.json());

// Mock Order DB
const orders = [];

app.post('/orders', async (req, res) => {
    const { productId, quantity, userId } = req.body;

    try {
        // 1. Check and Deduct Inventory
        const inventoryResponse = await axios.post(`${INVENTORY_SERVICE_URL}/inventory/deduct`, {
            productId,
            quantity
        });

        if (inventoryResponse.status !== 200) {
            return res.status(400).json({ message: 'Inventory check failed' });
        }

        // 2. Create Order
        const order = { id: orders.length + 1, productId, quantity, userId, status: 'CONFIRMED' };
        orders.push(order);

        // 3. Send Notification (Async)
        axios.post(`${NOTIFICATION_SERVICE_URL}/notifications`, {
            userId,
            message: `Order #${order.id} confirmed!`
        }).catch(err => console.error('Failed to send notification', err.message));

        res.status(201).json(order);

    } catch (error) {
        console.error(error.message);
        res.status(500).json({ message: 'Failed to place order', error: error.message });
    }
});

app.get('/orders', (req, res) => {
    res.json(orders);
});

app.listen(PORT, () => {
    console.log(`Order Service running on port ${PORT}`);
});
