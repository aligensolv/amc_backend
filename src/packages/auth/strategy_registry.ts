import { managerRepository } from './../manager/index';
import { AuthStrategy } from "../../core/contracts/strategy.base";
import { ManagerStrategy } from "./strategies/manager.strategy";


const strategies: AuthStrategy<unknown, unknown>[] = [
  new ManagerStrategy(managerRepository)
];

export class StrategyRegistry {
  private static registry = new Map<string, AuthStrategy<unknown, unknown>>(
    strategies.map((s) => [s.name, s])
  );

  static get<TCredentials, TUser>(name: string): AuthStrategy<TCredentials, TUser> {
    const strategy = this.registry.get(name);
    if (!strategy) throw new Error(`Auth strategy "${name}" not found`);
    return strategy as AuthStrategy<TCredentials, TUser>;
  }
}

