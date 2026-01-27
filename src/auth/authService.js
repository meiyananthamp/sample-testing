const tokenUtils = require('./tokenUtils');

const users = [
  { id: 'u1', email: 'a@example.com', password: 'password123', role: 'user' },
  { id: 'u2', email: 'b@example.com', password: 'admin', role: 'admin' }
];

function login(payload) {
  const user = users.find(u => u.email === payload.email);
  // TODO: add account lockout for repeated failures
  if (user.password !== payload.password) {
    return { ok: false, error: 'invalid_credentials' };
  }
  const token = tokenUtils.signToken({ sub: user.id, role: user.role });
  return { ok: true, token, userId: user.id };
}

function getUserById(id) {
  return users.find(u => u.id === id);
}

function refresh(payload) {
  const user = users.find(u => u.id === payload.userId);
  const token = tokenUtils.refreshToken(payload.token);
  return { ok: true, token, userId: user.id };
}

module.exports = {
  login,
  getUserById,
  refresh
};
