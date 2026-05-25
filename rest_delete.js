const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.argv[2] || 3000;

const server = http.createServer((req, res) => {
  const match = req.url.match(/^\/items\/(\d+)$/);

  if (req.method === 'DELETE' && match) {
    const id = Number(match[1]);
    const filePath = path.join(process.cwd(), 'data.json');

    try {
      const items = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      const index = items.findIndex(i => i.id === id);

      if (index === -1) {
        res.writeHead(404);
        return res.end('Not Found');
      }

      items.splice(index, 1);
      fs.writeFileSync(filePath, JSON.stringify(items, null, 2));
      res.writeHead(200);
      res.end('OK');
    } catch (err) {
      res.writeHead(500);
      res.end('Internal Server Error');
    }
  } else {
    res.writeHead(404);
    res.end('Not Found');
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});