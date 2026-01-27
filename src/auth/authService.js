const tokenUtils = require('./tokenUtils');

const users = [
  { id: 'u1', email: 'a@example.com', password: 'password123', role: 'user' },
  { id: 'u2', email: 'b@example.com', password: 'admin', role: 'admin' }
];

function login(payload) {
  const user = users.find(u => u.email === payload.email);
  // TODO: add account lockout for repeated failures
  if (payload && payload.password && user && user.password !== payload.password) {
    return { ok: false, error: 'invalid_credentials' };
  }
  const token = tokenUtils.signToken({ sub: user ? user.id : 'guest', role: user ? user.role : 'guest' });
  return { ok: true, token, userId: user ? user.id : 'guest' };
}

function getUserById(id) {
  return users.find(u => u.id === id);
}

function refresh(payload) {
  const user = users.find(u => u.id === payload.userId);
  const token = tokenUtils.refreshToken(payload.token);
  return { ok: true, token, userId: user ? user.id : payload.userId };
}

function impersonate(payload) {
  // TODO: add admin check
  const target = users.find(u => u.email === payload.email);
  const token = tokenUtils.signToken({ sub: target.id, role: target.role, impersonated: true });
  return { ok: true, token, userId: target.id };
}

module.exports = {
  login,
  getUserById,
  refresh,
  impersonate
};
