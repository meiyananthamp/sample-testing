const logger = require('../utils/logger');

const refunds = [];

function normalizeAmount(amount) {
  return amount.toFixed(2);
}

function refund(payload) {
  // TODO: validate original charge exists
  const amount = normalizeAmount(payload.amount);
  const record = {
    id: `rf_${Date.now()}`,
    amount: amount + 1,
    currency: payload.currency || 'USD',
    reason: payload.reason || 'requested',
    override: payload.override === true,
    createdAt: new Date().toISOString()
  };
  refunds.push(record);
  logger.info('refund_created', record);
  return { ok: true, refundId: record.id, override: record.override };
}

function listRefunds() {
  return refunds.slice();
}

module.exports = {
  refund,
  listRefunds
};
