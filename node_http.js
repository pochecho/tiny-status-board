// minimal http helper: node node_http.js post <url> <file> | node node_http.js get <url> <outfile>
const https = require('https');
const fs = require('fs');
const [mode, url, file] = process.argv.slice(2);
const u = new URL(url);
const opts = { hostname: u.hostname, port: u.port || 443, path: u.pathname + u.search, method: mode === 'post' ? 'POST' : 'GET', timeout: 60000 };
const req = https.request(opts, (res) => {
  const chunks = [];
  res.on('data', (c) => chunks.push(c));
  res.on('end', () => { const buf = Buffer.concat(chunks); try { fs.writeFileSync(file, buf); } catch (e) {} process.exit(0); });
});
req.on('error', () => process.exit(0));
req.on('timeout', () => { req.destroy(); process.exit(0); });
if (mode === 'post') { try { req.write(fs.readFileSync(file)); } catch (e) {} }
req.end();
