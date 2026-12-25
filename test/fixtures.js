import { test as base, expect } from '@playwright/test';
import { BookingService } from '../business/services/bookingService.js';
import { createApiClient } from '../core/apiClient.js';

export const test = base.extend({
  api: async ({}, use) => {
    const api = await createApiClient();
    await use(api);
    await api.dispose();
  },
  bookingService: async ({ api }, use) => {
    await use(new BookingService(api));
  },
});

export { expect };