"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ManagerStrategy = void 0;
const password_1 = require("../../../core/utils/auth/password");
const jwt_1 = require("../../../core/utils/auth/jwt");
class ManagerStrategy {
    name = 'manager';
    managerRepo;
    constructor(managerRepo) {
        this.managerRepo = managerRepo;
    }
    async authenticate(credentials) {
        const manager = await this.managerRepo.findOne({
            username: credentials.username
        });
        if (!manager)
            return null;
        const isPasswordValid = await (0, password_1.verifyPassword)(credentials.password, manager.password);
        if (!isPasswordValid)
            return null;
        return { id: manager.id, role: "manager", username: manager.username };
    }
    async login(credentials) {
        const user = await this.authenticate(credentials);
        if (!user)
            return null;
        const token = await this.issueTokens(user);
        return { user, token };
    }
    async getUser(credentials) {
        const manager = await this.managerRepo.findOne({
            username: credentials.username
        });
        return { id: manager.id, role: "manager", username: manager };
    }
    async logout(subject_id) {
        console.log(subject_id);
    }
    async issueTokens(user) {
        const accessToken = (0, jwt_1.generateToken)({ id: user.id, role: user.role });
        return { accessToken };
    }
    async verify(token) {
        const payload = (0, jwt_1.verifyToken)(token);
        if (!payload)
            return null;
        const manager = await this.managerRepo.findById(payload.id);
        if (!manager)
            return null;
        return { id: manager.id, role: "manager", username: manager.username };
    }
}
exports.ManagerStrategy = ManagerStrategy;
