import assert from 'node:assert/strict';
import { figureRows, withoutEmptyParts } from '../utils/screenRows.ts';
import { loadData } from '../screen/loadData.ts';

const freeze = (v) => {
  if (v && typeof v === 'object') {
    Object.values(v).forEach(freeze);
    Object.freeze(v);
  }
  return v;
};

// figureRows: finite figures keep the same object
for (const n of [4, 0, -3, 1.5]) {
  const row = freeze({ id: '1', quantityInStock: n });
  assert.equal(figureRows([row])[0], row);
}

// figureRows: other rows are copied with a figure
const cases = [
  [{ quantity: 7 }, 7],
  [{}, 0],
  [{ quantityInStock: '5', quantity: 9 }, 5],
  [{ quantityInStock: null, quantity: 9 }, 0],
  [{ quantityInStock: NaN, quantity: 9 }, 0],
  [{ quantityInStock: 'many' }, 0],
  [{ quantity: '12' }, 12],
];
for (const [extra, want] of cases) {
  const row = freeze({ id: '2', sku: 'B-2', unit: 'pcs', ...extra });
  const [out] = figureRows([row]);
  assert.notEqual(out, row);
  assert.deepEqual(out, { ...row, quantityInStock: want });
}

// figureRows: odd entries and odd inputs
assert.deepEqual(figureRows(freeze([null, 3, 'x', undefined, [1]])), [null, 3, 'x', undefined, [1]]);
for (const bad of [undefined, null, 3, 'x', {}]) {
  assert.deepEqual(figureRows(bad), []);
  assert.deepEqual(withoutEmptyParts(bad), []);
}

// withoutEmptyParts: empty entries are dropped, the rest kept
const part = { id: 'c1', status: 'ORDERED' };
const clean = { id: 'i0', components: [part] };
const noParts = { id: 'i2' };
const nullParts = { id: 'i3', components: null };
const dirty = { id: 'i1', qty: 2, components: [part, null, undefined, 4, 'x', [part]] };
const odd = { id: 'i4', components: 'none' };
const cleanOrder = { id: 'o0', items: [clean, noParts, nullParts] };
const dirtyOrder = { id: 'o1', status: 'OPEN', items: [clean, dirty, odd, null, 5] };
const orders = freeze([cleanOrder, dirtyOrder, null, 7, { id: 'o2' }, { id: 'o3', items: 'x' }]);
const out = withoutEmptyParts(orders);
assert.equal(out.length, orders.length);
for (const i of [0, 2, 3, 4, 5]) assert.equal(out[i], orders[i]);
assert.deepEqual(out[1], {
  id: 'o1',
  status: 'OPEN',
  items: [clean, { id: 'i1', qty: 2, components: [part] }, { id: 'i4', components: [] }, null, 5],
});
assert.equal(out[1].items[0], clean);
assert.equal(out[1].items[1].components[0], part);

// loadData: same reads and setters, same order, cleaned values
const calls = [];
const suppliers = [{ id: 's1' }];
const service = {
  getInventory: async () => (calls.push('getInventory'), freeze([{ id: '2', quantity: 7 }])),
  getOrders: async () => (calls.push('getOrders'), freeze([{ id: 'o1', items: [{ id: 'i1', components: [null] }] }])),
  getSuppliers: async () => (calls.push('getSuppliers'), suppliers),
};
const set = (name) => (v) => calls.push([name, v]);
await loadData(service, set('items'), set('orders'), set('suppliers'), set('loading'));
assert.deepEqual(calls, [
  'getInventory',
  'getOrders',
  'getSuppliers',
  ['items', [{ id: '2', quantity: 7, quantityInStock: 7 }]],
  ['orders', [{ id: 'o1', items: [{ id: 'i1', components: [] }] }]],
  ['suppliers', suppliers],
  ['loading', false],
]);

console.log('screenRows: all tests passed');
