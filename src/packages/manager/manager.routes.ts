import { Router } from "express";
import { getManagersHandler } from "./manager.controller";

const router = Router();

router.get("/managers", getManagersHandler);

export default router;
