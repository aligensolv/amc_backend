import { AuthStrategy, StrategyProvider } from "../../core/contracts/strategy.base";
import { StrategyRegistry } from "./strategy_registry";

export class AuthService {
    async validate<TCredentials, TUser>(
        strategyName: StrategyProvider,
        credentials: TCredentials
    ): Promise<TUser | null> {
        const strategy = StrategyRegistry.get(strategyName) as AuthStrategy<TCredentials, TUser>;
        if (!strategy) throw new Error(`Strategy "${strategyName}" not found`);
        return strategy.authenticate(credentials);
    }

    async login<TCredentials, TUser>(
        strategyName: StrategyProvider,
        credentials: TCredentials
    ): Promise<{ user: TUser; tokens: { accessToken: string; refreshToken?: string } }> {
        const strategy = StrategyRegistry.get(strategyName) as AuthStrategy<TCredentials, TUser>;
        if (!strategy) throw new Error(`Strategy "${strategyName}" not found`);

        const isValid = await strategy.authenticate(credentials);
        if (!isValid) throw new Error("Invalid credentials");

        const user = await strategy.getUser?.(credentials);
        const tokens = await strategy.issueTokens(user!);

        return { user: user!, tokens };
    }

    async logout(strategyName: StrategyProvider, subjectId: number): Promise<void> {
        const strategy = StrategyRegistry.get(strategyName);
        if (!strategy) throw new Error(`Strategy "${strategyName}" not found`);

        if (strategy.logout) {
            await strategy.logout(subjectId);
        }
    }
}
