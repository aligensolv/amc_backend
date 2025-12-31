"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StrategyRegistry = void 0;
const index_1 = require("./../manager/index");
const manager_strategy_1 = require("./strategies/manager.strategy");
const strategies = [
    new manager_strategy_1.ManagerStrategy(index_1.managerRepository)
];
class StrategyRegistry {
    static registry = new Map(strategies.map((s) => [s.name, s]));
    static get(name) {
        const strategy = this.registry.get(name);
        if (!strategy)
            throw new Error(`Auth strategy "${name}" not found`);
        return strategy;
    }
}
exports.StrategyRegistry = StrategyRegistry;
