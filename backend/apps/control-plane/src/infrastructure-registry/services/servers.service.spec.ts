import { BadRequestException, NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import {
  EntitlementTier,
  RegionStatus,
  ServerPoolStatus,
  ServerStatus
} from '@prisma/client';

import {
  RegionsRepository,
  ServerPoolRecord,
  ServerPoolsRepository,
  ServerRecord,
  ServersRepository
} from '../repositories';
import { ServersService } from './servers.service';

describe('ServersService', () => {
  const regionId = '6d97d5b5-6fae-4b41-bf9c-c8c9d3976374';
  const otherRegionId = '6f1602af-687e-4352-982d-571d0ac64db8';
  const serverPoolId = '492cfbc9-7e4e-4d6c-b2c0-05f4da3ab088';
  const serverId = 'd1889693-3320-475b-ae77-2f9ad4fa5698';

  type ServersRepositoryMock = jest.Mocked<
    Pick<
      ServersRepository,
      'create' | 'findMany' | 'findById' | 'update' | 'softDelete'
    >
  >;
  type RegionsRepositoryMock = jest.Mocked<
    Pick<
      RegionsRepository,
      'create' | 'findMany' | 'findById' | 'update' | 'softDelete'
    >
  >;
  type ServerPoolsRepositoryMock = jest.Mocked<
    Pick<
      ServerPoolsRepository,
      'create' | 'findMany' | 'findById' | 'update' | 'softDelete'
    >
  >;

  let serversRepository: ServersRepositoryMock;
  let regionsRepository: RegionsRepositoryMock;
  let serverPoolsRepository: ServerPoolsRepositoryMock;
  let service: ServersService;

  beforeEach(async () => {
    serversRepository = {
      create: jest.fn(),
      findMany: jest.fn(),
      findById: jest.fn(),
      update: jest.fn(),
      softDelete: jest.fn()
    };
    regionsRepository = {
      create: jest.fn(),
      findMany: jest.fn(),
      findById: jest.fn(),
      update: jest.fn(),
      softDelete: jest.fn()
    };
    serverPoolsRepository = {
      create: jest.fn(),
      findMany: jest.fn(),
      findById: jest.fn(),
      update: jest.fn(),
      softDelete: jest.fn()
    };

    const moduleRef: TestingModule = await Test.createTestingModule({
      providers: [
        ServersService,
        {
          provide: ServersRepository,
          useValue: serversRepository
        },
        {
          provide: RegionsRepository,
          useValue: regionsRepository
        },
        {
          provide: ServerPoolsRepository,
          useValue: serverPoolsRepository
        }
      ]
    }).compile();

    service = moduleRef.get(ServersService);
  });

  it('creates a server when the pool belongs to the selected region', async () => {
    const server = buildServerRecord(regionId, serverPoolId);
    regionsRepository.findById.mockResolvedValue(buildRegion(regionId));
    serverPoolsRepository.findById.mockResolvedValue(
      buildServerPoolRecord(regionId, serverPoolId)
    );
    serversRepository.create.mockResolvedValue(server);

    await expect(
      service.create({
        regionId,
        serverPoolId,
        hostname: 'wg-us-east-001',
        publicEndpoint: 'vpn-us-east-001.example.net:51820',
        wireGuardPublicKey: 'base64-wireguard-public-key'
      })
    ).resolves.toEqual(server);
  });

  it('rejects a server when the pool belongs to another region', async () => {
    regionsRepository.findById.mockResolvedValue(buildRegion(regionId));
    serverPoolsRepository.findById.mockResolvedValue(
      buildServerPoolRecord(otherRegionId, serverPoolId)
    );

    await expect(
      service.create({
        regionId,
        serverPoolId,
        hostname: 'wg-us-east-001',
        publicEndpoint: 'vpn-us-east-001.example.net:51820',
        wireGuardPublicKey: 'base64-wireguard-public-key'
      })
    ).rejects.toBeInstanceOf(BadRequestException);
    expect(serversRepository.create).not.toHaveBeenCalled();
  });

  it('raises not found when updating a missing server', async () => {
    serversRepository.findById.mockResolvedValue(null);

    await expect(
      service.update(serverId, {
        status: ServerStatus.ACTIVE
      })
    ).rejects.toBeInstanceOf(NotFoundException);
  });
});

function buildRegion(id: string) {
  const now = new Date();

  return {
    id,
    code: 'us-east',
    name: 'US East',
    countryCode: 'US',
    status: RegionStatus.ACTIVE,
    priority: 100,
    createdAt: now,
    updatedAt: now,
    deletedAt: null
  };
}

function buildServerPoolRecord(regionId: string, id: string): ServerPoolRecord {
  const now = new Date();
  const region = buildRegion(regionId);

  return {
    id,
    regionId,
    tier: EntitlementTier.FREE,
    name: 'free-general',
    status: ServerPoolStatus.ACTIVE,
    priority: 100,
    createdAt: now,
    updatedAt: now,
    deletedAt: null,
    region
  };
}

function buildServerRecord(
  regionId: string,
  serverPoolId: string
): ServerRecord {
  const now = new Date();
  const region = buildRegion(regionId);
  const serverPool = buildServerPoolRecord(regionId, serverPoolId);

  return {
    id: 'd1889693-3320-475b-ae77-2f9ad4fa5698',
    regionId,
    serverPoolId,
    hostname: 'wg-us-east-001',
    publicEndpoint: 'vpn-us-east-001.example.net:51820',
    wireGuardPublicKey: 'base64-wireguard-public-key',
    status: ServerStatus.PROVISIONING,
    capacityLimit: null,
    createdAt: now,
    updatedAt: now,
    deletedAt: null,
    region,
    serverPool
  };
}
