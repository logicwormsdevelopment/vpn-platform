import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';

import { PrismaService } from '../../common/prisma';
import {
  CreateServerDto,
  ListServersQueryDto,
  PaginatedResult,
  UpdateServerDto
} from '../dto';

export type ServerRecord = Prisma.ServerGetPayload<{
  include: {
    region: true;
    serverPool: true;
  };
}>;

@Injectable()
export class ServersRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateServerDto): Promise<ServerRecord> {
    return this.prisma.server.create({
      data,
      include: this.includeRelations()
    });
  }

  async findMany(
    query: ListServersQueryDto
  ): Promise<PaginatedResult<ServerRecord>> {
    const where = this.buildWhere(query);
    const skip = (query.page - 1) * query.pageSize;

    const [items, total] = await this.prisma.$transaction([
      this.prisma.server.findMany({
        where,
        include: this.includeRelations(),
        orderBy: [{ hostname: 'asc' }],
        skip,
        take: query.pageSize
      }),
      this.prisma.server.count({ where })
    ]);

    return {
      items,
      page: query.page,
      pageSize: query.pageSize,
      total,
      totalPages: Math.ceil(total / query.pageSize)
    };
  }

  async findById(id: string): Promise<ServerRecord | null> {
    return this.prisma.server.findFirst({
      where: {
        id,
        deletedAt: null
      },
      include: this.includeRelations()
    });
  }

  async update(id: string, data: UpdateServerDto): Promise<ServerRecord> {
    return this.prisma.server.update({
      where: { id },
      data,
      include: this.includeRelations()
    });
  }

  async softDelete(id: string): Promise<ServerRecord> {
    return this.prisma.server.update({
      where: { id },
      data: {
        deletedAt: new Date()
      },
      include: this.includeRelations()
    });
  }

  private buildWhere(query: ListServersQueryDto): Prisma.ServerWhereInput {
    return {
      deletedAt: null,
      ...(query.regionId ? { regionId: query.regionId } : {}),
      ...(query.serverPoolId ? { serverPoolId: query.serverPoolId } : {}),
      ...(query.status ? { status: query.status } : {})
    };
  }

  private includeRelations() {
    return {
      region: true,
      serverPool: true
    } satisfies Prisma.ServerInclude;
  }
}
