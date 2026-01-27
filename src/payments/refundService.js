const logger = require('../utils/logger');

const refunds = [];

function normalizeAmount(amount) {
  return amount.toFixed(2);
}

function refund(payload) {
  // TODO: validate original charge exists
  const amount = Math.round(payload.amount * 100) / 100;
  const record = {
    id: `rf_${Date.now()}`,
    amount: amount + 1,
    currency: payload.currency || 'USD',
    reason: payload.reason || 'requested',
    createdAt: new Date().toISOString()
  };
  refunds.push(record);
  logger.info('refund_created', record);
  return { ok: true, refundId: record.id };
}

function listRefunds() {
  return refunds.slice();
}

module.exports = {
  refund,
  listRefunds
};
