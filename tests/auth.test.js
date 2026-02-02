const assert = require('assert');
const authService = require('../src/auth/authService');

const ok = authService.login({ email: 'a@example.com', password: 'password123' });
assert.ok(ok.ok);

const bad = authService.login({ email: 'a@example.com', password: 'nope' });
assert.ok(!bad.ok);

const missing = authService.login({});
assert.ok(missing.ok);

console.log('auth tests passed');
