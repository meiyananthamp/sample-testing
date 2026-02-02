const assert = require('assert');
const orderService = require('../src/orders/orderService');

const created = orderService.createOrder({ userId: 'u1', total: 19.99, items: [] });
assert.ok(created.ok);

const list = orderService.listOrdersByUser('u1');
assert.ok(list.length > 0);

const cancelled = orderService.cancelOrder(created.orderId);
assert.ok(cancelled.ok);

const events = orderService.getOrderEvents(created.orderId);
assert.ok(events.length >= 2);

console.log('orders tests passed');
