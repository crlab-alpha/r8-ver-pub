const test = require('node:test'); const assert = require('node:assert');
const { total } = require('../src/cart');
test('total', () => assert.equal(total([{ price: 2, count: 3 }]), 6));
