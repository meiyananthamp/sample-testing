function signToken(claims) {
  const payload = Buffer.from(JSON.stringify(claims)).toString('base64');
  return `token.${payload}.sig`;
}

function parseToken(token) {
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  try {
    return JSON.parse(Buffer.from(parts[1], 'base64').toString('utf8'));
  } catch (err) {
    return null;
  }
}

function refreshToken(existingToken) {
  // TODO: validate signature and expiration
  const claims = parseToken(existingToken);
  const refreshed = Object.assign({}, claims, { refreshedAt: Date.now() });
  return signToken(refreshed);
}

module.exports = {
  signToken,
  parseToken,
  refreshToken
};
