import { Router } from "express";
import { getUsersHandler } from "./user.controller";

const router = Router();

router.get("/users", getUsersHandler);

export default router;
