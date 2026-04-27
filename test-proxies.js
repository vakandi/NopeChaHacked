#!/usr/bin/env node
// Test NopeCHA credits with different proxies

const https = require('https');
const http = require('http');

const API_URL = 'https://api.nopecha.com/v1/status?v=0.5.6';
const TIMEOUT = 8000;

const PROXIES = process.argv.slice(2);
if (PROXIES.length === 0) {
  console.log('Usage: node test-proxies.js ip:port:user:pass [ip2:port2:user2:pass2 ...]');
  console.log('Or: cat proxies.txt | node test-proxies.js');
  process.exit(1);
}

async function testProxy(proxyStr) {
  return new Promise((resolve) => {
    const parts = proxyStr.trim().split(':');
    if (parts.length < 4) { resolve({proxy: proxyStr, error: 'Invalid format'}); return; }
    const [host, port, user, pass] = parts;
    
    const options = {
      hostname: host, port: parseInt(port),
      path: API_URL, method: 'GET',
      headers: {'Proxy-Authorization': 'Basic ' + Buffer.from(user + ':' + pass).toString('base64')},
      timeout: TIMEOUT
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        try { resolve({proxy: proxyStr, ...JSON.parse(data)}); }
        catch(e) { resolve({proxy: proxyStr, error: e.message}); }
      });
    });
    req.on('error', (e) => resolve({proxy: proxyStr, error: e.message}));
    req.on('timeout', () => { req.destroy(); resolve({proxy: proxyStr, error: 'timeout'}); });
    req.end();
  });
}

async function run() {
  console.log('Testing proxies...\n');
  for (const proxy of PROXIES) {
    const result = await testProxy(proxy);
    const ip = proxy.split(':').slice(0,2).join(':');
    if (result.error) console.log('❌ ' + ip + ': ' + result.error);
    else if (result.credit) console.log('✅ ' + ip + ': ' + result.credit + ' credits');
    else console.log('⚠️ ' + ip + ': ' + JSON.stringify(result).substring(0,50));
    await new Promise(r => setTimeout(r, 500));
  }
}

run();