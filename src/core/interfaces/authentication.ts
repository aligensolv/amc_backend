import { Manager, ManagerPermission } from "@prisma/client";

type AuthorizedRequest = Express.Request & {
    authorization: string,
    subject: Manager & {
        permissions: ManagerPermission[]
    }
};


export { type AuthorizedRequest };