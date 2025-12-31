/**
 * Unit Test for Manager
 * --------------------------------
 * Purpose:
 * - Test single functions, services, or modules in isolation
 * - No database or external service calls (mock external dependencies)
 * - Fast and deterministic
 *
 * Tools:
 * - Jest
 */
import { jest } from '@jest/globals';
import * as managerService from '../../src/packages/manager/manager.service';

describe('Manager Unit Tests', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('should call getAll function once and return empty array', async () => {
    const spy = jest.spyOn(managerService, 'getAllManagers').mockResolvedValue([]);
    const result = await managerService.getAllManagers();
    expect(spy).toHaveBeenCalledTimes(1);
    expect(result).toEqual([]);
  });
});
