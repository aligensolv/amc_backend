export * from "./manager.controller";
import { ManagerService } from "./manager.service";
export * from "./manager.mapper";
export * from "./manager.dto";
export * from "./manager.schema";
import { ManagerRepository } from "./manager.repo";
export * from "./manager.factory";
export * from "./manager.seeder";
export { default as ManagerRoutes } from "./manager.routes";

// Dependency Injection Setup (Composition Root)
export const managerRepository = new ManagerRepository();
export const managerService = new ManagerService(managerRepository);

// Re-exporting the class for consumers who might need the type
export { ManagerService };
