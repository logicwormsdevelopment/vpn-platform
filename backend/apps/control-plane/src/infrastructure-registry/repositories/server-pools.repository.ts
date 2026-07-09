import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';

import { PrismaService } from '../../common/prisma';
import {
  CreateServerPoolDto,
  ListServerPoolsQueryDto,
  PaginatedResult,
  UpdateServerPoolDto
} from '../dto';

export type ServerPoolRecord = Prisma.ServerPoolGetPayload<{
  include: {
    region: true;
  };
}>;

@Injectable()
export class ServerPoolsRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateServerPoolDto): Promise<ServerPoolRecord> {
    return this.prisma.serverPool.create({
      data,
      include: this.includeRelations()
    });
  }

  async findMany(
    query: ListServerPoolsQueryDto
  ): Promise<PaginatedResult<ServerPoolRecord>> {
    const where = this.buildWhere(query);
    const skip = (query.page - 1) * query.pageSize;

    const [items, total] = await this.prisma.$transaction([
      this.prisma.serverPool.findMany({
        where,
        include: this.includeRelations(),
        orderBy: [{ priority: 'asc' }, { name: 'asc' }],
        skip,
        take: query.pageSize
      }),
      this.prisma.serverPool.count({ where })
    ]);

    return {
      items,
      page: query.page,
      pageSize: query.pageSize,
      total,
      totalPages: Math.ceil(total / query.pageSize)
    };
  }

  async findById(id: string): Promise<ServerPoolRecord | null> {
    return this.prisma.serverPool.findFirst({
      where: {
        id,
        deletedAt: null
      },
      include: this.includeRelations()
    });
  }

  async update(
    id: string,
    data: UpdateServerPoolDto
  ): Promise<ServerPoolRecord> {
    return this.prisma.serverPool.update({
      where: { id },
      data,
      include: this.includeRelations()
    });
  }

  async softDelete(id: string): Promise<ServerPoolRecord> {
    return this.prisma.serverPool.update({
      where: { id },
      data: {
        deletedAt: new Date()
      },
      include: this.includeRelations()
    });
  }

  private buildWhere(
    query: ListServerPoolsQueryDto
  ): Prisma.ServerPoolWhereInput {
    return {
      deletedAt: null,
      ...(query.regionId ? { regionId: query.regionId } : {}),
      ...(query.tier ? { tier: query.tier } : {}),
      ...(query.status ? { status: query.status } : {})
    };
  }

  private includeRelations() {
    return {
      region: true
    } satisfies Prisma.ServerPoolInclude;
  }
}
