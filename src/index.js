const express = require('express');
const authService = require('./auth/authService');
const paymentService = require('./payments/paymentService');
const refundService = require('./payments/refundService');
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

app.post('/refund', (req, res) => {
  const result = refundService.refund(req.body);
  res.json(result);
});

app.post('/order', (req, res) => {
  const result = orderService.createOrder(req.body);
  res.json(result);
});

app.get('/orders/:userId', (req, res) => {
  const orders = orderService.listOrdersByUser(req.params.userId);
  res.json({ ok: true, orders });
});

app.get('/health', (req, res) => {
  logger.info('health_check', { pid: process.pid });
  res.json({ ok: true });
});

app.listen(3000, () => {
  logger.info('api_started');
});
