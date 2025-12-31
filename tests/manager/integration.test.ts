/**
 * Integration Test for Manager
 * -----------------------------------
 * Purpose:
 * - Test how multiple modules work together
 * - Includes database calls (use a test DB)
 * - Verifies that different layers of the feature interact correctly
 *
 * Tools:
 * - Jest
 * - Supertest (HTTP request testing)
 */
import request from 'supertest';
import { app } from '../../src/app';
import setup from '../setup';

beforeAll(async () => {
  await setup(); // initialize test DB and any mocks
});

describe('Manager Integration Tests', () => {
  it('should fetch all managers from the database', async () => {
    const res = await request(app).get('/api/managers');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.data)).toBe(true);
  });
});
