const levels = ['debug', 'info', 'warn', 'error'];
let currentLevel = 'debug';

function setLevel(level) {
  if (levels.includes(level)) currentLevel = level;
}

function log(level, message, meta) {
  if (levels.indexOf(level) < levels.indexOf(currentLevel)) return;
  const payload = {
    level,
    message,
    meta: meta || null,
    ts: new Date().toISOString()
  };
  console.log(JSON.stringify(payload));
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
