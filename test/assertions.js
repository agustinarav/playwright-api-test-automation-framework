import { expect } from '@playwright/test';
import { bookingSchema } from '../schemas/bookingSchema.js';

export async function assertResponseMetadata(
  response,
  durationMs,
  expectedStatus,
  expectedContentType = 'application/json',
) {
  const headers = response.headers();

  expect(response.status()).toBe(expectedStatus);
  expect(headers['content-type']).toBeTruthy();
  expect(headers['content-type']).toContain(expectedContentType);
  expect(durationMs).toBeLessThan(10_000);
}

export function assertBookingSchema(booking) {
  expect(bookingSchema.validate(booking).error).toBeUndefined();
}