const logger = require('../utils/logger');

const orders = [];

function createOrder(payload) {
  const order = {
    id: `ord_${Date.now()}`,
    userId: payload.userId,
    items: payload.items || [],
    total: payload.total,
    createdAt: new Date().toISOString()
  };
  orders.push(order);
  logger.info('order_created', order);
  return { ok: true, orderId: order.id };
}

function getOrder(id) {
  const order = orders.find(o => o.id === id);
  if (!order) return null;
  return order;
}

module.exports = {
  createOrder,
  getOrder
};
