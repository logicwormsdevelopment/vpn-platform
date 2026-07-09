import { Injectable, NotFoundException } from '@nestjs/common';

import {
  CreateServerPoolDto,
  ListServerPoolsQueryDto,
  PaginatedResult,
  UpdateServerPoolDto
} from '../dto';
import {
  RegionsRepository,
  ServerPoolRecord,
  ServerPoolsRepository
} from '../repositories';
import { mapPrismaWriteError } from './prisma-error.util';

@Injectable()
export class ServerPoolsService {
  constructor(
    private readonly serverPoolsRepository: ServerPoolsRepository,
    private readonly regionsRepository: RegionsRepository
  ) {}

  async create(data: CreateServerPoolDto): Promise<ServerPoolRecord> {
    await this.ensureRegionExists(data.regionId);

    try {
      return await this.serverPoolsRepository.create(data);
    } catch (error) {
      mapPrismaWriteError(error);
    }
  }

  async findMany(
    query: ListServerPoolsQueryDto
  ): Promise<PaginatedResult<ServerPoolRecord>> {
    return this.serverPoolsRepository.findMany(query);
  }

  async findById(id: string): Promise<ServerPoolRecord> {
    const serverPool = await this.serverPoolsRepository.findById(id);
    if (!serverPool) {
      throw new NotFoundException('Server pool not found');
    }

    return serverPool;
  }

  async update(
    id: string,
    data: UpdateServerPoolDto
  ): Promise<ServerPoolRecord> {
    await this.findById(id);
    if (data.regionId) {
      await this.ensureRegionExists(data.regionId);
    }

    try {
      return await this.serverPoolsRepository.update(id, data);
    } catch (error) {
      mapPrismaWriteError(error);
    }
  }

  async softDelete(id: string): Promise<ServerPoolRecord> {
    await this.findById(id);
    return this.serverPoolsRepository.softDelete(id);
  }

  private async ensureRegionExists(regionId: string): Promise<void> {
    const region = await this.regionsRepository.findById(regionId);
    if (!region) {
      throw new NotFoundException('Region not found');
    }
  }
}
