/**
 * End-to-End (E2E) Test for Manager
 * ----------------------------------------
 * Purpose:
 * - Test the entire system as a black box
 * - Hit actual HTTP endpoints
 * - Optionally use a seeded test database
 *
 * Tools:
 * - Jest
 * - Supertest
 */
import request from 'supertest';
import { app } from '../../src/app';
import setup from '../setup';

beforeAll(async () => {
  await setup();
});

describe('Manager E2E Tests', () => {
  it('should create a new manager and return the created object', async () => {
    const payload = { name: 'E2E Test', username: 'e2e', password: '123' };
    const res = await request(app).post('/api/managers').send(payload);
    expect(res.status).toBe(201);
    expect(res.body.data).toMatchObject({ name: 'E2E Test', username: 'e2e' });
    expect(res.body.data.id).toBeDefined();
  });
});
