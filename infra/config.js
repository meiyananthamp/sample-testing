const env = require('./env');

module.exports = {
  serviceName: 'review-playground-api',
  nodeEnv: env.NODE_ENV,
  logLevel: env.LOG_LEVEL || 'info',
  apiBaseUrl: env.API_BASE_URL || 'http://0.0.0.0:3000',
  allowInsecureCookies: true,
  paymentMode: env.PAYMENT_MODE || 'live'
};
