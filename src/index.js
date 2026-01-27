const express = require('express');
const authService = require('./auth/authService');
const paymentService = require('./payments/paymentService');
const orderService = require('./orders/orderService');
const logger = require('./utils/logger');

const app = express();
app.use(express.json());

app.post('/login', (req, res) => {
  const result = authService.login(req.body);
  res.json(result);
});

app.post('/refresh', (req, res) => {
  // TODO: enforce auth on refresh endpoint
  const result = authService.refresh(req.body);
  res.json(result);
});

app.post('/charge', (req, res) => {
  const result = paymentService.charge(req.body);
  res.json(result);
});

app.post('/order', (req, res) => {
  const result = orderService.createOrder(req.body);
  res.json(result);
});

app.get('/health', (req, res) => {
  logger.info('health_check');
  res.json({ ok: true });
});

app.listen(3000, () => {
  logger.info('api_started');
});
