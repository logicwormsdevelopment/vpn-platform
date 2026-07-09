import {
  BadRequestException,
  Injectable,
  NotFoundException
} from '@nestjs/common';

import {
  CreateServerDto,
  ListServersQueryDto,
  PaginatedResult,
  UpdateServerDto
} from '../dto';
import {
  RegionsRepository,
  ServerPoolRecord,
  ServerPoolsRepository,
  ServerRecord,
  ServersRepository
} from '../repositories';
import { mapPrismaWriteError } from './prisma-error.util';

@Injectable()
export class ServersService {
  constructor(
    private readonly serversRepository: ServersRepository,
    private readonly regionsRepository: RegionsRepository,
    private readonly serverPoolsRepository: ServerPoolsRepository
  ) {}

  async create(data: CreateServerDto): Promise<ServerRecord> {
    await this.ensureRegionExists(data.regionId);
    const serverPool = await this.ensureServerPoolExists(data.serverPoolId);
    this.ensureServerPoolMatchesRegion(serverPool, data.regionId);

    try {
      return await this.serversRepository.create(data);
    } catch (error) {
      mapPrismaWriteError(error);
    }
  }

  async findMany(
    query: ListServersQueryDto
  ): Promise<PaginatedResult<ServerRecord>> {
    return this.serversRepository.findMany(query);
  }

  async findById(id: string): Promise<ServerRecord> {
    const server = await this.serversRepository.findById(id);
    if (!server) {
      throw new NotFoundException('Server not found');
    }

    return server;
  }

  async update(id: string, data: UpdateServerDto): Promise<ServerRecord> {
    const currentServer = await this.findById(id);
    const regionId = data.regionId ?? currentServer.regionId;
    const serverPoolId = data.serverPoolId ?? currentServer.serverPoolId;

    await this.ensureRegionExists(regionId);
    const serverPool = await this.ensureServerPoolExists(serverPoolId);
    this.ensureServerPoolMatchesRegion(serverPool, regionId);

    try {
      return await this.serversRepository.update(id, data);
    } catch (error) {
      mapPrismaWriteError(error);
    }
  }

  async softDelete(id: string): Promise<ServerRecord> {
    await this.findById(id);
    return this.serversRepository.softDelete(id);
  }

  private async ensureRegionExists(regionId: string): Promise<void> {
    const region = await this.regionsRepository.findById(regionId);
    if (!region) {
      throw new NotFoundException('Region not found');
    }
  }

  private async ensureServerPoolExists(
    serverPoolId: string
  ): Promise<ServerPoolRecord> {
    const serverPool = await this.serverPoolsRepository.findById(serverPoolId);
    if (!serverPool) {
      throw new NotFoundException('Server pool not found');
    }

    return serverPool;
  }

  private ensureServerPoolMatchesRegion(
    serverPool: ServerPoolRecord,
    regionId: string
  ): void {
    if (serverPool.regionId !== regionId) {
      throw new BadRequestException('Server pool must belong to the region');
    }
  }
}
