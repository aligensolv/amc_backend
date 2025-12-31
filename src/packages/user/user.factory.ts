import { faker } from "@faker-js/faker";
import type { User } from "@prisma/client";

export class UserFactory {
  /**
   * Define the model's default state.
   */
  static definition(): Omit<User, 'id'> {
    return {
      // Customize the fields based on your User model

    };
  }

  /**
   * Create a single User instance.
   */
  static make(overrides: Partial<Omit<User, 'id'>> = {}): Omit<User, 'id'> {
    return {
      ...this.definition(),
      ...overrides,
    };
  }

  /**
   * Create multiple User instances.
   */
  static count(amount: number): {
    make(overrides?: Partial<Omit<User, 'id'>>): Omit<User, 'id'>[];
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
  static state(stateOverrides: Partial<Omit<User, 'id'>>): {
    make(overrides?: Partial<Omit<User, 'id'>>): Omit<User, 'id'>;
    count(amount: number): {
      make(overrides?: Partial<Omit<User, 'id'>>): Omit<User, 'id'>[];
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
