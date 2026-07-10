import {
  AuditEventType,
  ClientKind,
  DevicePlatform,
  IdentityKind
} from '@prisma/client';

import { DevicesRepository } from './devices.repository';

describe('DevicesRepository', () => {
  it('creates identity, device, and privacy-safe audit event in one transaction', async () => {
    const identity = {
      id: '3e2f908f-f34c-4f81-bd0e-4d3bdfb8d597'
    };
    const device = {
      id: 'e637590d-281d-48f1-bd87-d3948b6cf931'
    };
    const tx = {
      identity: {
        create: jest.fn().mockResolvedValue(identity)
      },
      device: {
        create: jest.fn().mockResolvedValue(device)
      },
      auditEvent: {
        create: jest.fn().mockResolvedValue({})
      }
    };
    const prisma = {
      $transaction: jest.fn(
        async (
          callback: (transactionClient: typeof tx) => Promise<unknown>
        ): Promise<unknown> => callback(tx)
      )
    };
    const repository = new DevicesRepository(prisma as never);

    await repository.createAnonymousDevice({
      appVersion: '1.0.0',
      clientKind: ClientKind.MOBILE,
      devicePublicIdHash: 'hashed-device-public-id',
      hasInstallId: true,
      hasPublicKey: false,
      platform: DevicePlatform.ANDROID
    });

    expect(tx.identity.create).toHaveBeenCalledWith({
      data: {
        kind: IdentityKind.ANONYMOUS,
        lastSeenAt: expect.any(Date)
      }
    });
    expect(tx.device.create).toHaveBeenCalledWith({
      data: {
        identityId: identity.id,
        platform: DevicePlatform.ANDROID,
        clientKind: ClientKind.MOBILE,
        appVersion: '1.0.0',
        devicePublicIdHash: 'hashed-device-public-id',
        lastSeenAt: expect.any(Date)
      }
    });
    expect(tx.auditEvent.create).toHaveBeenCalledWith({
      data: {
        actorIdentityId: identity.id,
        actorDeviceId: device.id,
        eventType: AuditEventType.DEVICE_REGISTERED,
        targetType: 'Device',
        targetId: device.id,
        metadata: {
          platform: DevicePlatform.ANDROID,
          clientKind: ClientKind.MOBILE,
          hasInstallId: true,
          hasPublicKey: false
        }
      }
    });
  });
});
