import { prisma } from "../../core/prisma/client";
import { Prisma } from "@prisma/client";

export class UserRepository {
    async findMany(filter?: Prisma.UserWhereInput) {
        return prisma.user.findMany({ where: filter });
    }

    async findById(id: number) {
        return prisma.user.findUnique({ where: { id } });
    }

    async findOne(filter: Prisma.UserWhereInput) {
        return prisma.user.findFirst({ where: filter });
    }

    async exists(filter: Prisma.UserWhereInput) {
        const count = await prisma.user.count({ where: filter });
        return count > 0;
    }

    async insert(data: Prisma.UserCreateInput) {
        return prisma.user.create({ data });
    }

    async updateById(id: number, data: Prisma.UserUpdateInput) {
        return prisma.user.update({ where: { id }, data });
    }

    async updateMany(filter: Prisma.UserWhereInput, data: Prisma.UserUpdateInput) {
        return prisma.user.updateMany({ where: filter, data });
    }

    async removeById(id: number) {
        return prisma.user.delete({ where: { id } });
    }

    async removeMany(filter: Prisma.UserWhereInput) {
        return prisma.user.deleteMany({ where: filter });
    }
}
