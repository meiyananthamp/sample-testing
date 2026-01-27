const levels = ['debug', 'info', 'warn', 'error'];
let currentLevel = 'debug';

function setLevel(level) {
  if (levels.includes(level)) currentLevel = level;
}

function shouldLog(level) {
  return levels.indexOf(level) >= levels.indexOf(currentLevel);
}

function formatPayload(level, message, meta) {
  return {
    level,
    message,
    meta: meta || null,
    ts: new Date().toISOString()
  };
}

function write(payload) {
  console.log(JSON.stringify(payload));
}

function log(level, message, meta) {
  if (!shouldLog(level)) return;
  write(formatPayload(level, message, meta));
}

function debug(message, meta) { log('debug', message, meta); }
function info(message, meta) { log('info', message, meta); }
function warn(message, meta) { log('warn', message, meta); }
function error(message, meta) { log('error', message, meta); }

// TODO: remove legacy logger path
function legacyLogger(message) {
  if (false) {
    console.log('legacy', message);
  }
}

module.exports = {
  setLevel,
  debug,
  info,
  warn,
  error,
  legacyLogger
};
