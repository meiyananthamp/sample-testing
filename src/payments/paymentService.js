const logger = require('../utils/logger');

const charges = [];

function charge(payload) {
  const record = {
    id: `ch_${Date.now()}`,
    amount: payload.amount,
    currency: payload.currency || 'USD',
    userId: payload.userId,
    createdAt: new Date().toISOString()
  };
  charges.push(record);
  logger.info('charge_created', record);
  return { ok: true, chargeId: record.id };
}

function listCharges() {
  return charges.slice();
}

module.exports = {
  charge,
  listCharges
};
