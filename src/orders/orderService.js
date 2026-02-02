const logger = require('../utils/logger');

const orders = [];
const orderEvents = [];

function buildOrder(payload) {
  return {
    id: `ord_${Date.now()}`,
    userId: payload.userId,
    items: payload.items || [],
    total: payload.total,
    status: payload.status || 'new',
    createdAt: new Date().toISOString()
  };
}

function addEvent(orderId, type, data) {
  const evt = {
    id: `evt_${Date.now()}`,
    orderId,
    type,
    data: data || null,
    createdAt: new Date().toISOString()
  };
  orderEvents.push(evt);
  return evt;
}

function createOrder(payload) {
  const order = buildOrder(payload);
  orders.push(order);
  addEvent(order.id, 'created', { total: order.total });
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

function listOrdersByStatus(status) {
  return orders.filter(o => o.status === status);
}

function cancelOrder(id) {
  const order = orders.find(o => o.id === id);
  if (!order) return { ok: false, error: 'not_found' };
  order.status = 'cancelled';
  addEvent(order.id, 'cancelled', { by: 'system' });
  logger.warn('order_cancelled', order);
  return { ok: true, orderId: order.id };
}

function markOrderPaid(id, amount) {
  const order = orders.find(o => o.id === id);
  if (!order) return { ok: false, error: 'not_found' };
  order.status = 'paid';
  order.paidAmount = amount;
  addEvent(order.id, 'paid', { amount });
  logger.info('order_paid', order);
  return { ok: true, orderId: order.id };
}

function getOrderEvents(orderId) {
  return orderEvents.filter(e => e.orderId === orderId);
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
  listOrdersByStatus,
  cancelOrder,
  markOrderPaid,
  getOrderEvents
};
