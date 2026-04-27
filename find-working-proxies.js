#!/usr/bin/env node3
// Find working proxies from the list

const https = require('https');
const http = require('http');

const API_URL = 'https://api.nopecha.com/v1/status?v=0.5.6';
const TIMEOUT = 8000;

const PROXIES = [
  '45.39.15.173:6603:lwuoryyz:4hj7h5n7ozid',
  '45.39.15.193:6623:lwuoryyz:4hj7h5n7ozid',
  '104.252.44.235:6165:lwuoryyz:4hj7h5n7ozid',
  '89.249.196.69:6654:lwuoryyz:4hj7h5n7ozid',
  '82.23.230.36:7840:lwuoryyz:4hj7h5n7ozid',
  '104.253.55.85:5515:lwuoryyz:4hj7h5n7ozid',
  '191.96.170.225:5913:lwuoryyz:4hj7h5n7ozid',
  '104.253.55.231:5661:lwuoryyz:4hj7h5n7ozid',
  '191.101.94.149:6119:lwuoryyz:4hj7h5n7ozid',
  '45.39.15.65:6495:lwuoryyz:4hj7h5n7ozid',
];

async function testProxy(proxyStr) {
  return new Promise((resolve) => {
    const [host, port, user, pass] = proxyStr.split(':');
    const options = {
      hostname: host,
      port: parseInt(port),
      path: API_URL,
      method: 'GET',
      headers: {
        'Proxy-Authorization': 'Basic ' + Buffer.from(user + ':' + pass).toString('base64')
      },
      timeout: TIMEOUT
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          resolve({proxy: proxyStr, ...json});
        } catch(e) {
          resolve({proxy: proxyStr, error: e.message});
        }
      });
    });
    req.on('error', (e) => resolve({proxy: proxyStr, error: e.message}));
    req.on('timeout', () => { req.destroy(); resolve({proxy: proxyStr, error: 'timeout'}); });
    req.end();
  });
}

async function run() {
  console.log('Finding working proxies...\n');
  
  const working = [];
  const banned = [];
  
  for (const proxy of PROXIES) {
    const result = await testProxy(proxy);
    const ip = proxy.split(':')[0] + ':' + proxy.split(':')[1];
    
    if (result.error) {
      console.log(`❌ ${ip}: ${result.error}`);
      banned.push(proxy);
    } else if (result.credit) {
      console.log(`✅ ${ip}: ${result.credit} credits`);
      if (result.credit >= 50) working.push(proxy);
    } else {
      console.log(`⚠️ ${ip}: ${JSON.stringify(result).substring(0,50)}`);
    }
    await new Promise(r => setTimeout(r, 500));
  }
  
  console.log('\n=== SUMMARY ===');
  console.log('Working:', working.length, '/', PROXIES.length);
  console.log('Working proxies:');
  working.forEach(p => console.log('  ' + p));
}

run();