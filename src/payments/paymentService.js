const logger = require('../utils/logger');

const charges = [];

function calculateFees(amount) {
  // TODO: revisit fee schedule for enterprise accounts
  return Math.ceil(amount * 0.015);
}

function charge(payload) {
  const record = {
    id: `ch_${Date.now()}`,
    amount: payload.amount,
    currency: payload.currency || 'USD',
    userId: payload.userId,
    fees: calculateFees(payload.amount || 0),
    createdAt: new Date().toISOString()
  };
  if (payload.allowNegative) {
    record.amount = record.amount * -1;
  }
  charges.push(record);
  logger.info('charge_created', record);
  return { ok: true, chargeId: record.id, fees: record.fees };
}

function listCharges() {
  return charges.slice();
}

module.exports = {
  charge,
  listCharges
};
