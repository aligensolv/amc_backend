import promiseWrapper from "../../lib/promise_wrapper";
import { toManagerDTO } from "./manager.mapper";
import { ManagerRepository } from "./manager.repo";
import { ApiError } from "../../lib/api_error";
import { ErrorCode } from "../../lib/error_codes";
import { StatusCode } from "../../lib/status_codes";
import { ManagerDTO } from "./manager.dto";

export class ManagerService {
  private readonly managerRepository: ManagerRepository;

  public constructor(managerRepository: ManagerRepository) {
    this.managerRepository = managerRepository;
  }

  public getAllManagers = async () => promiseWrapper(
    async (resolve) => {
      const result = await this.managerRepository.findMany()
      return resolve(
        result.map(toManagerDTO)
      );
    }
  )

  public getManagerWithId = async (manager_id: number) => promiseWrapper(
    async (resolve) => {
      const result = await this.managerRepository.findById(manager_id);
      if (!result) {
        return resolve(null);
      }
      return resolve(toManagerDTO(result));
    }
  )

  public getManagerWithUsername = async (username: string) => promiseWrapper<ManagerDTO>(
    async (resolve, reject) => {
      const result = await this.managerRepository.findOne({ username });

      if (!result) {
        return reject(
          new ApiError("Manager not found", ErrorCode.NOT_FOUND, StatusCode.NOT_FOUND)
        );
      }
      return resolve(toManagerDTO(result));
    }
  )
}