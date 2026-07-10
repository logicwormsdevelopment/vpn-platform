import { Injectable } from '@nestjs/common';
import {
  AuditEventType,
  ClientKind,
  Device,
  DevicePlatform,
  Identity,
  IdentityKind
} from '@prisma/client';

import { PrismaService } from '../../common/prisma';

export interface RegisteredDeviceRecord {
  identity: Identity;
  device: Device;
}

interface CreateAnonymousDeviceInput {
  appVersion: string;
  clientKind: ClientKind;
  devicePublicIdHash: string;
  hasInstallId: boolean;
  hasPublicKey: boolean;
  platform: DevicePlatform;
}

@Injectable()
export class DevicesRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findRegisteredDevice(
    devicePublicIdHash: string
  ): Promise<RegisteredDeviceRecord | null> {
    const device = await this.prisma.device.findUnique({
      where: { devicePublicIdHash },
      include: { identity: true }
    });

    if (!device?.identity) {
      return null;
    }

    return {
      identity: device.identity,
      device
    };
  }

  async createAnonymousDevice(
    input: CreateAnonymousDeviceInput
  ): Promise<RegisteredDeviceRecord> {
    return this.prisma.$transaction(async (tx) => {
      const identity = await tx.identity.create({
        data: {
          kind: IdentityKind.ANONYMOUS,
          lastSeenAt: new Date()
        }
      });

      const device = await tx.device.create({
        data: {
          identityId: identity.id,
          platform: input.platform,
          clientKind: input.clientKind,
          appVersion: input.appVersion,
          devicePublicIdHash: input.devicePublicIdHash,
          lastSeenAt: new Date()
        }
      });

      await tx.auditEvent.create({
        data: {
          actorIdentityId: identity.id,
          actorDeviceId: device.id,
          eventType: AuditEventType.DEVICE_REGISTERED,
          targetType: 'Device',
          targetId: device.id,
          metadata: {
            platform: input.platform,
            clientKind: input.clientKind,
            hasInstallId: input.hasInstallId,
            hasPublicKey: input.hasPublicKey
          }
        }
      });

      return {
        identity,
        device
      };
    });
  }
}
