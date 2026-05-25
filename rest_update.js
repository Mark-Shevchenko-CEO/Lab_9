const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.argv[2] || 3000;

const server = http.createServer((req, res) => {
  const match = req.url.match(/^\/items\/(\d+)$/);

  if (req.method === 'PUT' && match) {
    const id = Number(match[1]);
    let body = '';

    req.on('data', chunk => { body += chunk; });

    req.on('end', () => {
      try {
        const updates = JSON.parse(body);
        const filePath = path.join(process.cwd(), 'data.json');
        const items = JSON.parse(fs.readFileSync(filePath, 'utf8'));
        const index = items.findIndex(i => i.id === id);

        if (index === -1) {
          res.writeHead(404);
          return res.end('Not Found');
        }

        items[index] = { ...items[index], ...updates };
        fs.writeFileSync(filePath, JSON.stringify(items, null, 2));
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(items[index]));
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