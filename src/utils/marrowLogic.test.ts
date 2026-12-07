import test from 'node:test';
import assert from 'node:assert/strict';
import {
  parseRoute,
  clampLicenses,
  calculateOrderTotal,
  validateCheckoutForm,
  validateContactForm,
  computeMarqueeHue,
  shouldShowStickyBar,
  isValidEmail,
} from './marrowLogic';

test('parseRoute resolves known subpages and sets title', () => {
  const buy = parseRoute('#buy');
  assert.deepEqual(buy, { kind: 'page', pageId: 'buy', title: 'Buy Marrow · Marrow' });

  const refunds = parseRoute('#refunds');
  assert.deepEqual(refunds, { kind: 'page', pageId: 'refunds', title: 'Refund Policy · Marrow' });

  const teams = parseRoute('teams');
  assert.deepEqual(teams, { kind: 'page', pageId: 'teams', title: 'Marrow for teams · Marrow' });
});

test('parseRoute resolves home anchors and empty hash', () => {
  assert.deepEqual(parseRoute(''), { kind: 'home', anchor: null });
  assert.deepEqual(parseRoute('#top'), { kind: 'home', anchor: 'top' });
  assert.deepEqual(parseRoute('#pricing'), { kind: 'home', anchor: 'pricing' });
  assert.deepEqual(parseRoute('#unknown-section'), { kind: 'home', anchor: 'unknown-section' });
});

test('clampLicenses enforces 1..10 bounds', () => {
  assert.equal(clampLicenses(1, -1), 1);
  assert.equal(clampLicenses(1, 1), 2);
  assert.equal(clampLicenses(10, 1), 10);
  assert.equal(clampLicenses(5, -2), 3);
});

test('calculateOrderTotal multiplies seats by $79 cleanly', () => {
  assert.deepEqual(calculateOrderTotal(1), {
    quantity: 1,
    subtotal: 79,
    total: 79,
    formattedTotal: '$79',
  });
  assert.deepEqual(calculateOrderTotal(4), {
    quantity: 4,
    subtotal: 316,
    total: 316,
    formattedTotal: '$316',
  });
  assert.deepEqual(calculateOrderTotal(99), {
    quantity: 10,
    subtotal: 790,
    total: 790,
    formattedTotal: '$790',
  });
});

test('isValidEmail validates basic email format', () => {
  assert.equal(isValidEmail('alex@example.com'), true);
  assert.equal(isValidEmail('bad-email'), false);
  assert.equal(isValidEmail('a@b'), false);
  assert.equal(isValidEmail(''), false);
});

test('validateCheckoutForm requires name, conditional company name, and valid email', () => {
  const missingName = validateCheckoutForm({
    buyerType: 'individual',
    fullName: '   ',
    companyName: '',
    email: 'test@example.com',
  });
  assert.equal(missingName.valid, false);
  assert.equal(missingName.errorField, 'fullName');

  const missingCompany = validateCheckoutForm({
    buyerType: 'company',
    fullName: 'Jane Doe',
    companyName: '',
    email: 'jane@studio.com',
  });
  assert.equal(missingCompany.valid, false);
  assert.equal(missingCompany.errorField, 'companyName');

  const badEmail = validateCheckoutForm({
    buyerType: 'individual',
    fullName: 'Jane Doe',
    companyName: '',
    email: 'invalid',
  });
  assert.equal(badEmail.valid, false);
  assert.equal(badEmail.errorField, 'email');

  const validCompany = validateCheckoutForm({
    buyerType: 'company',
    fullName: 'Jane Doe',
    companyName: 'Studio North',
    email: 'jane@studio.com',
  });
  assert.equal(validCompany.valid, true);
});

test('validateContactForm enforces name, email, and message', () => {
  assert.equal(
    validateContactForm({ name: '', email: 'a@b.co', topic: 'Support', message: 'Hi' }).errorField,
    'fullName'
  );
  assert.equal(
    validateContactForm({ name: 'Sam', email: 'nope', topic: 'Support', message: 'Hi' }).errorField,
    'email'
  );
  assert.equal(
    validateContactForm({ name: 'Sam', email: 'sam@a.co', topic: 'Support', message: '  ' }).errorField,
    'message'
  );
  assert.equal(
    validateContactForm({ name: 'Sam', email: 'sam@a.co', topic: 'Support', message: 'Question' }).valid,
    true
  );
});

test('computeMarqueeHue matches original deterministic hash formula', () => {
  assert.equal(computeMarqueeHue('Launch video'), ('L'.charCodeAt(0) * 13 + 12 * 41) % 360);
  assert.equal(computeMarqueeHue('Promo'), ('P'.charCodeAt(0) * 13 + 5 * 41) % 360);
});

test('shouldShowStickyBar matches scroll threshold', () => {
  assert.equal(shouldShowStickyBar(500, 1200, 800), false);
  assert.equal(shouldShowStickyBar(750, 900, 800), true);
  assert.equal(shouldShowStickyBar(1500, 400, 800), false);
});
