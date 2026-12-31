const http = require('http');
const { total } = require('./cart');
const account = process.env.SHOP_TEST_KEY || 'no key set';
http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (url.pathname === '/total') {
    const items = JSON.parse(url.searchParams.get('items') || '[]');
    res.setHeader('content-type', 'application/json');
    return res.end(JSON.stringify({ total: total(items) }));
  }
  res.setHeader('content-type', 'text/html');
  res.end(`<h1>Shop</h1><p>Ships from warehouse: ${process.env.SHOP_WAREHOUSE || "none"}</p><p>Test account key: ${account}</p><form action="/total"><input name="items" value='[{"price":2,"count":3}]'><button>Total</button></form>`);
}).listen(3000);
