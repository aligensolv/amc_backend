import { faker } from "@faker-js/faker";
import type { Manager } from "@prisma/client";

export class ManagerFactory {
  /**
   * Define the model's default state.
   */
  static definition(): Omit<Manager, 'id'> {
    return {
      // Customize the fields based on your Manager model

    };
  }

  /**
   * Create a single Manager instance.
   */
  static make(overrides: Partial<Omit<Manager, 'id'>> = {}): Omit<Manager, 'id'> {
    return {
      ...this.definition(),
      ...overrides,
    };
  }

  /**
   * Create multiple Manager instances.
   */
  static count(amount: number): {
    make(overrides?: Partial<Omit<Manager, 'id'>>): Omit<Manager, 'id'>[];
  } {
    return {
      make: (overrides = {}) => {
        return Array.from({ length: amount }, () => this.make(overrides));
      },
    };
  }

  /**
   * Define a state modification.
   */
  static state(stateOverrides: Partial<Omit<Manager, 'id'>>): {
    make(overrides?: Partial<Omit<Manager, 'id'>>): Omit<Manager, 'id'>;
    count(amount: number): {
      make(overrides?: Partial<Omit<Manager, 'id'>>): Omit<Manager, 'id'>[];
    };
  } {
    return {
      make: (overrides = {}) => this.make({ ...stateOverrides, ...overrides }),
      count: (amount: number) => ({
        make: (overrides = {}) => {
          return Array.from({ length: amount }, () => this.make({ ...stateOverrides, ...overrides }));
        },
      }),
    };
  }
}
