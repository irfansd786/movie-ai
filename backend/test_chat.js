const http = require('http');

function postChat(message) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify({ message });

    const options = {
      hostname: 'localhost',
      port: 3001,
      path: '/api/chat',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(data),
      },
    };

    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => (body += chunk));
      res.on('end', () => {
        try {
          const json = JSON.parse(body);
          console.log('Status:', res.statusCode);
          console.log('Response:', JSON.stringify(json, null, 2));
          resolve(json);
        } catch (e) {
          console.error('Parse failed', e.message, body);
          reject(e);
        }
      });
    });

    req.on('error', (err) => reject(err));
    req.write(data);
    req.end();
  });
}

(async () => {
  try {
    await postChat('hi');
  } catch (e) {
    console.error('Test failed:', e.message);
    process.exit(1);
  }
})();
