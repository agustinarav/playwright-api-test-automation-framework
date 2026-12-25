import { request } from '@playwright/test';

import { API_BASE_URL } from './config.js';

export async function createApiClient() {
  const apiContext = await request.newContext({
    baseURL: API_BASE_URL,
    extraHTTPHeaders: {
      'Content-Type': 'application/json',
    },
  });

  return apiContext;
}