"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const strategy_registry_1 = require("./strategy_registry");
class AuthService {
    async validate(strategyName, credentials) {
        const strategy = strategy_registry_1.StrategyRegistry.get(strategyName);
        if (!strategy)
            throw new Error(`Strategy "${strategyName}" not found`);
        return strategy.authenticate(credentials);
    }
    async login(strategyName, credentials) {
        const strategy = strategy_registry_1.StrategyRegistry.get(strategyName);
        if (!strategy)
            throw new Error(`Strategy "${strategyName}" not found`);
        const isValid = await strategy.authenticate(credentials);
        if (!isValid)
            throw new Error("Invalid credentials");
        const user = await strategy.getUser?.(credentials);
        const tokens = await strategy.issueTokens(user);
        return { user: user, tokens };
    }
    async logout(strategyName, subjectId) {
        const strategy = strategy_registry_1.StrategyRegistry.get(strategyName);
        if (!strategy)
            throw new Error(`Strategy "${strategyName}" not found`);
        if (strategy.logout) {
            await strategy.logout(subjectId);
        }
    }
}
exports.AuthService = AuthService;
