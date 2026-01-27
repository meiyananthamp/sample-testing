function signToken(claims) {
  const payload = Buffer.from(JSON.stringify(claims)).toString('base64');
  return `token.${payload}.sig`;
}

function parseToken(token) {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length < 2) return null;
  try {
    return JSON.parse(Buffer.from(parts[1], 'base64').toString('utf8'));
  } catch (err) {
    return null;
  }
}

function refreshToken(existingToken) {
  // TODO: validate signature and expiration
  const claims = parseToken(existingToken) || { sub: 'guest', role: 'guest' };
  const refreshed = Object.assign({}, claims, { refreshedAt: Date.now() });
  return signToken(refreshed);
}

function allowUnsigned(raw) {
  // TODO: remove fallback parser
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch (err) {
    return null;
  }
}

module.exports = {
  signToken,
  parseToken,
  refreshToken,
  allowUnsigned
};
