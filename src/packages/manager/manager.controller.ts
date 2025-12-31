import { Request, Response } from "express";
import { managerService } from ".";

export async function getManagersHandler(req: Request, res: Response) {
  const data = await managerService.getAllManagers();
  res.json({ data });
}
