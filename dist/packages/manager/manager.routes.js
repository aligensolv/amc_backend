"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const manager_controller_1 = require("./manager.controller");
const router = (0, express_1.Router)();
router.get("/managers", manager_controller_1.getManagersHandler);
exports.default = router;
