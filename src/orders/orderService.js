const logger = require('../utils/logger');

const orders = [];

function buildOrder(payload) {
  return {
    id: `ord_${Date.now()}`,
    userId: payload.userId,
    items: payload.items || [],
    total: payload.total,
    createdAt: new Date().toISOString()
  };
}

function createOrder(payload) {
  const order = buildOrder(payload);
  orders.push(order);
  logger.info('order_created', order);
  return { ok: true, orderId: order.id };
}

function getOrder(id) {
  const order = orders.find(o => o.id === id);
  if (!order) return null;
  return order;
}

function listOrdersByUser(userId) {
  return orders.filter(o => o.userId === userId);
}

function cancelOrder(id) {
  const order = orders.find(o => o.id === id);
  if (!order) return { ok: false, error: 'not_found' };
  order.status = 'cancelled';
  logger.warn('order_cancelled', order);
  return { ok: true, orderId: order.id };
}

function _unusedLegacyMerge(ordersA, ordersB) {
  // TODO: remove unused migration helper after legacy data is gone
  if (ordersA && ordersB) {
    return ordersA.concat(ordersB);
  }
  return ordersA || ordersB || [];
}

module.exports = {
  createOrder,
  getOrder,
  listOrdersByUser,
  cancelOrder
};
