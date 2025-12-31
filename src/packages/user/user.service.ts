import promiseWrapper from "../../lib/promise_wrapper";
import { toUserDTO } from "./user.mapper";
import UserRepository from "./user.repo";


export class UserService {
  public getAllUsers = async () => promiseWrapper(
    async (resolve) => {
      const result = await UserRepository.getAllUsers()
      return resolve(
        result.map(toUserDTO)
      );
    }
  )
}

export const userService = new UserService()
