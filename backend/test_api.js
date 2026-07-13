const http = require('http');

function testApi(path) {
  return new Promise((resolve, reject) => {
    const req = http.get(`http://localhost:3001${path}`, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          console.log(`✓ ${path}`);
          console.log('  Response:', JSON.stringify(json, null, 2).slice(0, 300));
          resolve(json);
        } catch (e) {
          console.error(`✗ ${path}: Parse failed`, e.message);
          reject(e);
        }
      });
    });
    req.on('error', (err) => {
      console.error(`✗ ${path}: Connection failed`, err.message);
      reject(err);
    });
  });
}

(async () => {
  try {
    console.log('Testing API endpoints...\n');
    await testApi('/api/movies/search?name=avatar');
    console.log('\n');
    await testApi('/api/movies/19995');
    console.log('\nAll tests passed!');
  } catch (e) {
    console.error('Test failed:', e.message);
  }
})();
