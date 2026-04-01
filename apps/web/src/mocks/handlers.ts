/**
 * Mock Service Worker (MSW) handlers for the dashboard API endpoints.
 *
 * Use these handlers during local development to simulate backend responses
 * without needing the real API running. They're especially useful for
 * reproducing failure scenarios (401 unauthorized, 429 rate limiting, invalid
 * JSON payloads, etc.) so the UI can be hardened against real-world issues.
 *
 * Example usage:
 *   import { setupServer } from 'msw/node';
 *   const server = setupServer(...handlers);
 *   server.listen();
 */

import { http, HttpResponse } from 'msw';
import { DASHBOARD_ENDPOINT } from '@/constants/api';
import { achievements, coreStats, quickAccessCards, recentMatches } from '@/data/(app)/mocks/dashboardMocks';

export const handlers = [
  http.get(DASHBOARD_ENDPOINT, () => {
    return HttpResponse.json({
      recentMatches,
      achievements,
      coreStats,
      quickAccessCards,
      userName: 'Mocked Player',
    });
  }),

  http.get(`${DASHBOARD_ENDPOINT}?error=401`, () => {
    return HttpResponse.json(
      { message: 'Unauthorized' },
      {
        status: 401,
      },
    );
  }),

  http.get(`${DASHBOARD_ENDPOINT}?error=429`, () => {
    return HttpResponse.json(
      { message: 'Too many requests' },
      {
        status: 429,
      },
    );
  }),

  http.get(`${DASHBOARD_ENDPOINT}?error=invalid`, () => {
    return HttpResponse.text('this-is-not-json', {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }),
];