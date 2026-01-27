const fs = require('fs');
const path = require('path');
const https = require('https');
const crypto = require('crypto');

function base64Url(input) {
  return Buffer.from(input)
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

function createJwt(appId, privateKey) {
  const header = { alg: 'RS256', typ: 'JWT' };
  const now = Math.floor(Date.now() / 1000);
  const payload = {
    iat: now - 30,
    exp: now + 600,
    iss: appId
  };
  const encodedHeader = base64Url(JSON.stringify(header));
  const encodedPayload = base64Url(JSON.stringify(payload));
  const toSign = `${encodedHeader}.${encodedPayload}`;
  const signer = crypto.createSign('RSA-SHA256');
  signer.update(toSign);
  const signature = signer.sign(privateKey);
  return `${toSign}.${base64Url(signature)}`;
}

function requestJson(options, body) {
  return new Promise((resolve, reject) => {
    const req = https.request(options, res => {
      let data = '';
      res.on('data', chunk => (data += chunk));
      res.on('end', () => {
        const status = res.statusCode || 0;
        if (status < 200 || status >= 300) {
          return reject(new Error(`HTTP ${status}: ${data}`));
        }
        try {
          resolve(data ? JSON.parse(data) : {});
        } catch (err) {
          reject(err);
        }
      });
    });
    req.on('error', reject);
    if (body) {
      req.write(JSON.stringify(body));
    }
    req.end();
  });
}

function readJsonFile(filePath) {
  if (!filePath) return null;
  const abs = path.resolve(process.cwd(), filePath);
  if (!fs.existsSync(abs)) return null;
  return JSON.parse(fs.readFileSync(abs, 'utf8'));
}

async function main() {
  const appId = process.env.GITHUB_APP_ID;
  const installationId = process.env.GITHUB_APP_INSTALLATION_ID;
  const keyPath = process.env.GITHUB_APP_PRIVATE_KEY_PATH;
  const repo = process.env.GITHUB_REPO; // owner/name
  const prNumber = process.env.PR_NUMBER;

  if (!appId || !installationId || !keyPath || !repo || !prNumber) {
    console.error('Missing required env vars: GITHUB_APP_ID, GITHUB_APP_INSTALLATION_ID, GITHUB_APP_PRIVATE_KEY_PATH, GITHUB_REPO, PR_NUMBER');
    process.exit(1);
  }

  const privateKey = fs.readFileSync(path.resolve(process.cwd(), keyPath), 'utf8');
  const jwt = createJwt(appId, privateKey);

  const tokenResp = await requestJson({
    method: 'POST',
    hostname: 'api.github.com',
    path: `/app/installations/${installationId}/access_tokens`,
    headers: {
      'Authorization': `Bearer ${jwt}`,
      'Accept': 'application/vnd.github+json',
      'User-Agent': 'pr-review-playground-bot'
    }
  });

  const token = tokenResp.token;
  const [owner, name] = repo.split('/');
  const comments = readJsonFile(process.env.REVIEW_COMMENTS_PATH) || undefined;
  const event = process.env.REVIEW_EVENT || 'COMMENT';
  const body = process.env.REVIEW_BODY || 'Automated review from GitHub App bot.';

  const reviewBody = {
    body,
    event,
    comments
  };

  await requestJson({
    method: 'POST',
    hostname: 'api.github.com',
    path: `/repos/${owner}/${name}/pulls/${prNumber}/reviews`,
    headers: {
      'Authorization': `Bearer ${token}`,
      'Accept': 'application/vnd.github+json',
      'User-Agent': 'pr-review-playground-bot',
      'Content-Type': 'application/json'
    }
  }, reviewBody);

  console.log('Review submitted as GitHub App.');
}

main().catch(err => {
  console.error(err.message || err);
  process.exit(1);
});
