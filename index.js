const http = require('http');
const port = process.env.PORT || 3001;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify({
    app: 'api2-cloud',
    message: 'สวัสดี DevOps'
  }));
});

server.listen(port, () => {
  console.log(`api2-cloud listening on http://localhost:${port}`);
});