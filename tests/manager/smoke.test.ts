/**
 * Smoke Test for Manager
 * -----------------------------
 * Purpose:
 * - Quick check to ensure that endpoints respond
 * - Verifies that the feature is at least "alive"
 *
 * Tools:
 * - Jest
 * - Supertest
 */
import request from 'supertest';
import { app } from '../../src/app';

describe('Manager Smoke Tests', () => {
  it('should respond with 200 for GET /api/managers', async () => {
    const res = await request(app).get('/api/managers');
    expect(res.status).toBe(200);
  });
});
