import { Request, Response } from "express";
import UserService from "./user.service";

export async function getUsersHandler(req: Request, res: Response) {
  const data = await UserService.getAllUsers();
  res.json({ data });
}
