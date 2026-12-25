import { defineConfig } from '@playwright/test';
import { API_BASE_URL } from './core/config.js';

export default defineConfig({
  testDir: './test',

  use: {
    baseURL: API_BASE_URL,
  },

  reporter: 'list',
});
