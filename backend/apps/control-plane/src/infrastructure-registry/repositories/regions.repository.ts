import { Injectable } from '@nestjs/common';
import { Prisma, Region } from '@prisma/client';

import { PrismaService } from '../../common/prisma';
import {
  CreateRegionDto,
  ListRegionsQueryDto,
  PaginatedResult,
  UpdateRegionDto
} from '../dto';

@Injectable()
export class RegionsRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateRegionDto): Promise<Region> {
    return this.prisma.region.create({ data });
  }

  async findMany(query: ListRegionsQueryDto): Promise<PaginatedResult<Region>> {
    const where = this.buildWhere(query);
    const skip = (query.page - 1) * query.pageSize;

    const [items, total] = await this.prisma.$transaction([
      this.prisma.region.findMany({
        where,
        orderBy: [{ priority: 'asc' }, { code: 'asc' }],
        skip,
        take: query.pageSize
      }),
      this.prisma.region.count({ where })
    ]);

    return {
      items,
      page: query.page,
      pageSize: query.pageSize,
      total,
      totalPages: Math.ceil(total / query.pageSize)
    };
  }

  async findById(id: string): Promise<Region | null> {
    return this.prisma.region.findFirst({
      where: {
        id,
        deletedAt: null
      }
    });
  }

  async update(id: string, data: UpdateRegionDto): Promise<Region> {
    return this.prisma.region.update({
      where: { id },
      data
    });
  }

  async softDelete(id: string): Promise<Region> {
    return this.prisma.region.update({
      where: { id },
      data: {
        deletedAt: new Date()
      }
    });
  }

  private buildWhere(query: ListRegionsQueryDto): Prisma.RegionWhereInput {
    return {
      deletedAt: null,
      ...(query.status ? { status: query.status } : {}),
      ...(query.countryCode ? { countryCode: query.countryCode } : {})
    };
  }
}
