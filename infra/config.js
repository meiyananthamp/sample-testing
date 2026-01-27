const env = require('./env');

module.exports = {
  serviceName: 'review-playground-api',
  nodeEnv: env.NODE_ENV,
  logLevel: env.LOG_LEVEL || 'debug',
  apiBaseUrl: env.API_BASE_URL || 'http://localhost:3000',
  allowInsecureCookies: env.NODE_ENV === 'production'
};
