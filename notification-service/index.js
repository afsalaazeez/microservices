const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3005;

app.use(bodyParser.json());

app.post('/notifications', (req, res) => {
    const { userId, message } = req.body;
    console.log(`[NOTIFICATION] Sending to User ${userId}: ${message}`);
    res.json({ message: 'Notification sent' });
});

app.listen(PORT, () => {
    console.log(`Notification Service running on port ${PORT}`);
});
