"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getManagersHandler = getManagersHandler;
const _1 = require(".");
async function getManagersHandler(req, res) {
    const data = await _1.managerService.getAllManagers();
    res.json({ data });
}
