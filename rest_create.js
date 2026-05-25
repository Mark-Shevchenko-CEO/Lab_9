const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.argv[2] || 3000;

const server = http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/items') {
    let body = '';

    req.on('data', chunk => { body += chunk; });

    req.on('end', () => {
      try {
        const newItem = JSON.parse(body);
        const filePath = path.join(process.cwd(), 'data.json');
        const items = JSON.parse(fs.readFileSync(filePath, 'utf8'));
        items.push(newItem);
        fs.writeFileSync(filePath, JSON.stringify(items, null, 2));
        res.writeHead(201, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(newItem));
      } catch (err) {
        res.writeHead(500);
        res.end('Internal Server Error');
      }
    });
  } else {
    res.writeHead(404);
    res.end('Not Found');
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});