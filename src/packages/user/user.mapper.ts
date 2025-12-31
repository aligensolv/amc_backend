import type { User } from "@prisma/client";
import type { UserDTO } from "./user.dto";

// Transform DB result to DTO
export function toUserDTO(entity: User): UserDTO {
  return entity;
}
