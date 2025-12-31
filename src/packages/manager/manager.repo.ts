import { prisma } from "../../core/prisma/client";
import { Prisma } from "@prisma/client";

export class ManagerRepository {
    async findMany(filter?: Prisma.ManagerWhereInput) {
        return prisma.manager.findMany({ where: filter });
    }

    async findById(id: number) {
        return prisma.manager.findUnique({ where: { id } });
    }

    async findOne(filter: Prisma.ManagerWhereInput) {
        return prisma.manager.findFirst({ where: filter });
    }

    async exists(filter: Prisma.ManagerWhereInput) {
        const count = await prisma.manager.count({ where: filter });
        return count > 0;
    }

    async insert(data: Prisma.ManagerCreateInput) {
        return prisma.manager.create({ data });
    }

    async updateById(id: number, data: Prisma.ManagerUpdateInput) {
        return prisma.manager.update({ where: { id }, data });
    }

    async updateMany(filter: Prisma.ManagerWhereInput, data: Prisma.ManagerUpdateInput) {
        return prisma.manager.updateMany({ where: filter, data });
    }

    async removeById(id: number) {
        return prisma.manager.delete({ where: { id } });
    }

    async removeMany(filter: Prisma.ManagerWhereInput) {
        return prisma.manager.deleteMany({ where: filter });
    }
}