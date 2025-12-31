"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ManagerService = exports.managerService = exports.managerRepository = exports.ManagerRoutes = void 0;
__exportStar(require("./manager.controller"), exports);
const manager_service_1 = require("./manager.service");
Object.defineProperty(exports, "ManagerService", { enumerable: true, get: function () { return manager_service_1.ManagerService; } });
__exportStar(require("./manager.mapper"), exports);
__exportStar(require("./manager.dto"), exports);
__exportStar(require("./manager.schema"), exports);
const manager_repo_1 = require("./manager.repo");
__exportStar(require("./manager.factory"), exports);
__exportStar(require("./manager.seeder"), exports);
var manager_routes_1 = require("./manager.routes");
Object.defineProperty(exports, "ManagerRoutes", { enumerable: true, get: function () { return __importDefault(manager_routes_1).default; } });
// Dependency Injection Setup (Composition Root)
exports.managerRepository = new manager_repo_1.ManagerRepository();
exports.managerService = new manager_service_1.ManagerService(exports.managerRepository);
