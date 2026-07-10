import { DeviceStatus, IdentityKind, Prisma } from '@prisma/client';
import { ConfigService } from '@nestjs/config';

import { RegisterDevicePlatform } from '../dto';
import { DevicesRepository } from '../repositories';
import { DevicesService } from './devices.service';

const configService = {
  getOrThrow: jest.fn((key: string) => {
    if (key === 'app.deviceRegistration.hmacSecret') {
      return 'unit_test_device_registration_secret_32_chars';
    }

    throw new Error(`Unexpected config key: ${key}`);
  })
} as unknown as ConfigService;

describe('DevicesService', () => {
  it('returns the existing anonymous device for a known install ID', async () => {
    const findRegisteredDevice = jest.fn().mockResolvedValue({
      identity: {
        id: '3e2f908f-f34c-4f81-bd0e-4d3bdfb8d597',
        kind: IdentityKind.ANONYMOUS,
        deletedAt: null
      },
      device: {
        id: 'e637590d-281d-48f1-bd87-d3948b6cf931',
        status: DeviceStatus.ACTIVE
      }
    });
    const createAnonymousDevice = jest.fn();
    const repository = {
      findRegisteredDevice,
      createAnonymousDevice
    } as unknown as DevicesRepository;
    const service = new DevicesService(repository, configService);

    const result = await service.registerDevice({
      platform: RegisterDevicePlatform.ANDROID,
      appVersion: '1.0.0',
      installId: '0194f7f6-1f7d-7357-99b7-4aaf30adfc61'
    });

    expect(result).toEqual({
      identityId: '3e2f908f-f34c-4f81-bd0e-4d3bdfb8d597',
      deviceId: 'e637590d-281d-48f1-bd87-d3948b6cf931',
      devicePublicId: expect.stringMatching(/^dev_[A-Za-z0-9_-]{32}$/),
      deviceStatus: DeviceStatus.ACTIVE,
      identityStatus: 'ACTIVE'
    });
    expect(findRegisteredDevice).toHaveBeenCalledTimes(1);
    expect(createAnonymousDevice).not.toHaveBeenCalled();
  });

  it('creates an anonymous identity and device for a new install ID', async () => {
    const findRegisteredDevice = jest.fn().mockResolvedValue(null);
    const createAnonymousDevice = jest.fn().mockResolvedValue({
      identity: {
        id: '3e2f908f-f34c-4f81-bd0e-4d3bdfb8d597',
        kind: IdentityKind.ANONYMOUS,
        deletedAt: null
      },
      device: {
        id: 'e637590d-281d-48f1-bd87-d3948b6cf931',
        status: DeviceStatus.ACTIVE
      }
    });
    const repository = {
      findRegisteredDevice,
      createAnonymousDevice
    } as unknown as DevicesRepository;
    const service = new DevicesService(repository, configService);

    await service.registerDevice({
      platform: RegisterDevicePlatform.UNKNOWN,
      appVersion: '1.0.0',
      deviceName: 'My device',
      installId: '0194f7f6-1f7d-7357-99b7-4aaf30adfc61',
      publicKey: 'test-public-key-material'
    });

    expect(createAnonymousDevice).toHaveBeenCalledWith({
      appVersion: '1.0.0',
      clientKind: 'DESKTOP',
      devicePublicIdHash: expect.any(String),
      hasInstallId: true,
      hasPublicKey: true,
      platform: 'UNKNOWN'
    });
  });

  it('returns the existing device after a concurrent registration conflict', async () => {
    const uniqueConstraintError = new Prisma.PrismaClientKnownRequestError(
      'Unique conflict',
      {
        code: 'P2002',
        clientVersion: 'test'
      }
    );
    const findRegisteredDevice = jest
      .fn()
      .mockResolvedValueOnce(null)
      .mockResolvedValueOnce({
        identity: {
          id: '3e2f908f-f34c-4f81-bd0e-4d3bdfb8d597',
          kind: IdentityKind.ANONYMOUS,
          deletedAt: null
        },
        device: {
          id: 'e637590d-281d-48f1-bd87-d3948b6cf931',
          status: DeviceStatus.ACTIVE
        }
      });
    const createAnonymousDevice = jest
      .fn()
      .mockRejectedValue(uniqueConstraintError);
    const repository = {
      findRegisteredDevice,
      createAnonymousDevice
    } as unknown as DevicesRepository;
    const service = new DevicesService(repository, configService);

    const result = await service.registerDevice({
      platform: RegisterDevicePlatform.IOS,
      appVersion: '1.0.0',
      installId: '0194f7f6-1f7d-7357-99b7-4aaf30adfc61'
    });

    expect(result.deviceId).toBe('e637590d-281d-48f1-bd87-d3948b6cf931');
    expect(findRegisteredDevice).toHaveBeenCalledTimes(2);
  });
});
