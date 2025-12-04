const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();
const PORT = 8080;

// Routes
const routes = {
    '/api/auth': 'http://auth-service:3001',
    '/api/products': 'http://product-service:3002',
    '/api/inventory': 'http://inventory-service:3003',
    '/api/orders': 'http://order-service:3004',
    '/api/notifications': 'http://notification-service:3005',
};

for (const [path, target] of Object.entries(routes)) {
    app.use(path, createProxyMiddleware({
        target,
        changeOrigin: true,
        pathRewrite: {
            [`^${path}`]: '',
        },
    }));
}

app.get('/health', (req, res) => {
    res.json({ status: 'UP' });
});

app.listen(PORT, () => {
    console.log(`API Gateway running on port ${PORT}`);
});
