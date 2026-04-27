#!/usr/bin/env node3
// Test NopeCHA credits with different proxies

const https = require('https');
const http = require('http');

const API_URL = 'https://api.nopecha.com/v1/status?v=0.5.6';

const PROXIES = [
  '104.168.118.238:6194:lwuoryyz:4hj7h5n7ozid',
  '104.238.50.9:6555:lwuoryyz:4hj7h5n7ozid',
  '107.173.105.121:5808:lwuoryyz:4hj7h5n7ozid',
  '173.211.8.166:6278:lwuoryyz:4hj7h5n7ozid',
  '45.39.15.173:6603:lwuoryyz:4hj7h5n7ozid',
];

function testWithoutProxy() {
  return new Promise((resolve) => {
    console.log('\n=== TEST WITHOUT PROXY (Direct IP) ===');
    https.get(API_URL, (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          console.log('Result:', JSON.stringify(json, null, 2));
          resolve(json);
        } catch(e) {
          console.log('Error:', e.message);
          resolve(null);
        }
      });
    }).on('error', (e) => {
      console.log('Error:', e.message);
      resolve(null);
    });
  });
}

function testWithProxy(proxyStr) {
  return new Promise((resolve) => {
    const [host, port, user, pass] = proxyStr.split(':');
    console.log(`\n=== TEST WITH PROXY ${host}:${port} ===`);
    
    const options = {
      hostname: host,
      port: parseInt(port),
      path: API_URL,
      method: 'GET',
      headers: {
        'Proxy-Authorization': 'Basic ' + Buffer.from(user + ':' + pass).toString('base64')
      },
      timeout: 10000
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          console.log('Result:', JSON.stringify(json, null, 2));
          resolve(json);
        } catch(e) {
          console.log('Parse Error:', e.message, 'Data:', data.substring(0, 200));
          resolve(null);
        }
      });
    });

    req.on('error', (e) => {
      console.log('Proxy Error:', e.message);
      resolve(null);
    });

    req.on('timeout', () => {
      console.log('Timeout');
      req.destroy();
      resolve(null);
    });

    req.end();
  });
}

async function runTests() {
  console.log('Testing NopeCHA credits by IP...\n');
  
  // Test 1: No proxy
  const noProxy = await testWithoutProxy();
  console.log('\n--- NO PROXY RESULT ---');
  console.log('Credits:', noProxy?.credit, 'Plan:', noProxy?.plan);
  
  // Test 2: Each proxy
  for (const proxy of PROXIES) {
    const result = await testWithProxy(proxy);
    if (result) {
      console.log(`--> Credits: ${result.credit}, Plan: ${result.plan}`);
    }
    await new Promise(r => setTimeout(r, 1000));
  }
  
  console.log('\n=== DONE ===');
}

runTests();