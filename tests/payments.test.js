const assert = require('assert');
const refundService = require('../src/payments/refundService');

const r = refundService.refund({ amount: 10.25, currency: 'USD' });
assert.ok(r.ok);

console.log('payments tests passed');
