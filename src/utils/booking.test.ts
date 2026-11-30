import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppUrl,
  formatWhatsAppMessage,
  validateBookingForm,
  type BookingFormValues,
} from './booking';

const validBooking: BookingFormValues = {
  fullName: 'Aarav Mehta',
  phone: '+91 98765 43210',
  email: 'aarav@roastery.com',
  businessName: 'Aurum Specialty Coffee',
  serviceRequired: 'Business & Store Promotions',
  projectDescription: 'Launching our new flagship cafe and need a 45-second Instagram Reel.',
  preferredDate: '2026-12-15',
};

test('validateBookingForm rejects empty required fields with explicit errors', () => {
  const result = validateBookingForm({
    fullName: '',
    phone: '123',
    email: 'invalid-email',
    businessName: '',
    serviceRequired: '',
    projectDescription: 'short',
    preferredDate: '',
  });

  assert.equal(result.isValid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.email);
  assert.ok(result.errors.serviceRequired);
  assert.ok(result.errors.projectDescription);
  assert.ok(result.errors.preferredDate);
  assert.equal(result.errors.businessName, undefined);
});

test('validateBookingForm passes for complete valid booking input', () => {
  const result = validateBookingForm(validBooking);
  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
});

test('formatWhatsAppMessage embeds all submitted booking details cleanly', () => {
  const msg = formatWhatsAppMessage(validBooking);
  assert.match(msg, /Aarav Mehta/);
  assert.match(msg, /Aurum Specialty Coffee/);
  assert.match(msg, /Business & Store Promotions/);
  assert.match(msg, /2026-12-15/);
});

test('buildWhatsAppUrl uses wa.me when digits configured and send fallback for placeholder', () => {
  const placeholderResult = buildWhatsAppUrl('YOUR_WHATSAPP_NUMBER', 'Hello ELITE SHOOT');
  assert.equal(placeholderResult.hasConfiguredNumber, false);
  assert.ok(placeholderResult.url.startsWith('https://api.whatsapp.com/send?text='));

  const realResult = buildWhatsAppUrl('+91 98765-43210', 'Hello ELITE SHOOT');
  assert.equal(realResult.hasConfiguredNumber, true);
  assert.ok(realResult.url.startsWith('https://wa.me/919876543210?text='));
});
