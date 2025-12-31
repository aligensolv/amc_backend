import type { Manager } from "@prisma/client";
import type { ManagerDTO } from "./manager.dto";

// Transform DB result to DTO
export function toManagerDTO(entity: Manager): ManagerDTO {
  return entity;
}
