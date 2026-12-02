const test = require('node:test');
const assert = require('node:assert/strict');
const invoice = require('../lib/invoice');

// In-memory snapshots of the workshop scenarios; never read the JSON database.
const order1001 = {
  id: 1001,
  items: [
    { id: 8, sku: 'BEV-001', name: 'Assam CTC Masala Chai 250g', hsn: '0902', price: 140, qty: 2 },
    { id: 2, sku: 'GRN-002', name: 'Unpolished Toor Dal 1kg', hsn: '0713', price: 165, qty: 2 }
  ],
  coupon: '', subtotal: 610, discount: 0, tax: 66.9, total: 676.9
};

const order1002 = {
  id: 1002,
  items: [
    { id: 1, sku: 'GRN-001', name: 'Indrayani Basmati Rice 5kg', hsn: '1006', price: 640, qty: 1 },
    { id: 4, sku: 'OIL-001', name: 'Cold-Pressed Sunflower Oil 1L', hsn: '1512', price: 190, qty: 2 }
  ],
  coupon: 'SAVE10', subtotal: 1020, discount: 102, tax: 45.9, total: 963.9
};

const order1004 = {
  id: 1004,
  items: [
    { id: 5, sku: 'OIL-002', name: 'Cold-Pressed Groundnut Oil 5L', hsn: '1508', price: 1120, qty: 2 }
  ],
  coupon: 'SAVE10', subtotal: 2240, discount: 150, tax: 104.5, total: 2194.5
};

const order1008 = {
  id: 1008,
  items: [
    { id: 8, sku: 'BEV-001', name: 'Assam CTC Masala Chai 250g', hsn: '0902', price: 140, qty: 1 },
    { id: 12, sku: 'BEV-003', name: 'Kokum Sherbet Concentrate 750ml', hsn: '2106', price: 180, qty: 2 }
  ],
  coupon: '', subtotal: 500, discount: 0, tax: 90, total: 590
};

test('invoice applies each line item HSN GST slab', () => {
  const figures = invoice.computeInvoiceFigures(order1001);
  assert.equal(figures.tax, order1001.tax);
  assert.equal(figures.total, order1001.total);
  assert.equal(figures.rows[0].gstPercent, 18);
  assert.equal(figures.rows[1].gstPercent, 5);
});

test('invoice uses checkout discount and GST figures for SAVE10 orders', () => {
  const figures = invoice.computeInvoiceFigures(order1002);
  assert.equal(figures.discount, order1002.discount);
  assert.equal(figures.tax, order1002.tax);
  assert.equal(figures.total, order1002.total);
});

test('invoice respects SAVE10 maximum discount and checkout totals', () => {
  const figures = invoice.computeInvoiceFigures(order1004);
  assert.equal(figures.discount, order1004.discount);
  assert.equal(figures.tax, order1004.tax);
  assert.equal(figures.total, order1004.total);
});

test('all 18% items without a coupon continue to match checkout', () => {
  const figures = invoice.computeInvoiceFigures(order1008);
  assert.equal(figures.tax, order1008.tax);
  assert.equal(figures.total, order1008.total);
});
