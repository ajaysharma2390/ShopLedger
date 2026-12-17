var test = require('node:test');
var assert = require('node:assert/strict');
var store = require('../lib/store');
var app = require('../server');

test('cash checkout and printed HTML agree on capped mixed GST', async function (t) {
  var db = structuredClone(require('../data/demo.json'));
  db.nextOrderId = 1001;
  t.mock.method(store, 'read', () => structuredClone(db));
  t.mock.method(store, 'write', updated => { db = structuredClone(updated); });
  var server = app.listen(0, '127.0.0.1');
  t.after(() => new Promise(resolve => server.close(resolve)));
  await require('node:events').once(server, 'listening');
  var base = 'http://127.0.0.1:' + server.address().port;
  var response = await fetch(base + '/api/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ items: [{ id: 1, qty: 2 }, { id: 2, qty: 2 }], coupon: 'SAVE10' })
  });
  assert.equal(response.status, 201);
  var order = await response.json();
  assert.deepEqual([order.subtotal, order.discount, order.tax, order.total],
    [2240, 150, 177.65, 2267.65]);

  var print = await fetch(base + '/orders/' + order.id + '/invoice');
  assert.equal(print.status, 200);
  var html = await print.text();
  assert.match(html, />5%<\/td><td class="r">₹52\.25</);
  assert.match(html, />12%<\/td><td class="r">₹125\.40</);
  assert.match(html, /Gross Subtotal<\/td><td class="r">₹2240\.00</);
  assert.match(html, /Coupon Discount \(SAVE10\)<\/td><td [^>]+>-₹150\.00</);
  assert.match(html, /Total GST\)<\/td><td class="r">₹177\.65</);
  assert.match(html, /Invoice Total<\/td><td class="r">₹2267\.65</);
  assert.doesNotMatch(html, /Accountant Reconciliation Notice/);
});
