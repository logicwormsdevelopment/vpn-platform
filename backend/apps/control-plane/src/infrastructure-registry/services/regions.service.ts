import { Injectable, NotFoundException } from '@nestjs/common';
import { Region } from '@prisma/client';

import {
  CreateRegionDto,
  ListRegionsQueryDto,
  PaginatedResult,
  UpdateRegionDto
} from '../dto';
import { RegionsRepository } from '../repositories';
import { mapPrismaWriteError } from './prisma-error.util';

@Injectable()
export class RegionsService {
  constructor(private readonly regionsRepository: RegionsRepository) {}

  async create(data: CreateRegionDto): Promise<Region> {
    try {
      return await this.regionsRepository.create(data);
    } catch (error) {
      mapPrismaWriteError(error);
    }
  }

  async findMany(query: ListRegionsQueryDto): Promise<PaginatedResult<Region>> {
    return this.regionsRepository.findMany(query);
  }

  async findById(id: string): Promise<Region> {
    const region = await this.regionsRepository.findById(id);
    if (!region) {
      throw new NotFoundException('Region not found');
    }

    return region;
  }

  async update(id: string, data: UpdateRegionDto): Promise<Region> {
    await this.findById(id);

    try {
      return await this.regionsRepository.update(id, data);
    } catch (error) {
      mapPrismaWriteError(error);
    }
  }

  async softDelete(id: string): Promise<Region> {
    await this.findById(id);
    return this.regionsRepository.softDelete(id);
  }
}
