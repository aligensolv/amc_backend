"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ManagerService = void 0;
const promise_wrapper_1 = __importDefault(require("../../lib/promise_wrapper"));
const manager_mapper_1 = require("./manager.mapper");
const api_error_1 = require("../../lib/api_error");
const error_codes_1 = require("../../lib/error_codes");
const status_codes_1 = require("../../lib/status_codes");
class ManagerService {
    managerRepository;
    constructor(managerRepository) {
        this.managerRepository = managerRepository;
    }
    getAllManagers = async () => (0, promise_wrapper_1.default)(async (resolve) => {
        const result = await this.managerRepository.findMany();
        return resolve(result.map(manager_mapper_1.toManagerDTO));
    });
    getManagerWithId = async (manager_id) => (0, promise_wrapper_1.default)(async (resolve) => {
        const result = await this.managerRepository.findById(manager_id);
        if (!result) {
            return resolve(null);
        }
        return resolve((0, manager_mapper_1.toManagerDTO)(result));
    });
    getManagerWithUsername = async (username) => (0, promise_wrapper_1.default)(async (resolve, reject) => {
        const result = await this.managerRepository.findOne({ username });
        if (!result) {
            return reject(new api_error_1.ApiError("Manager not found", error_codes_1.ErrorCode.NOT_FOUND, status_codes_1.StatusCode.NOT_FOUND));
        }
        return resolve((0, manager_mapper_1.toManagerDTO)(result));
    });
}
exports.ManagerService = ManagerService;
