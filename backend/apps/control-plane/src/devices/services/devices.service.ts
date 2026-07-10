import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ClientKind, DevicePlatform, Prisma } from '@prisma/client';
import { createHmac, randomBytes } from 'node:crypto';

import { RegisterDeviceDto, RegisterDevicePlatform } from '../dto';
import { DevicesRepository, RegisteredDeviceRecord } from '../repositories';

export interface RegisteredDeviceResponse {
  identityId: string;
  deviceId: string;
  devicePublicId: string;
  deviceStatus: string;
  identityStatus: string;
}

@Injectable()
export class DevicesService {
  constructor(
    private readonly devicesRepository: DevicesRepository,
    private readonly configService: ConfigService
  ) {}

  async registerDevice(
    data: RegisterDeviceDto
  ): Promise<RegisteredDeviceResponse> {
    const devicePublicId = data.installId
      ? this.deriveDevicePublicId(data.installId)
      : this.generateDevicePublicId();
    const devicePublicIdHash = this.hashValue(devicePublicId);

    const existingDevice =
      data.installId &&
      (await this.devicesRepository.findRegisteredDevice(devicePublicIdHash));

    if (existingDevice) {
      return this.toResponse(existingDevice, devicePublicId);
    }

    const createdDevice = await this.createOrFindDevice({
      data,
      devicePublicIdHash
    });

    return this.toResponse(createdDevice, devicePublicId);
  }

  private async createOrFindDevice(input: {
    data: RegisterDeviceDto;
    devicePublicIdHash: string;
  }): Promise<RegisteredDeviceRecord> {
    try {
      return await this.devicesRepository.createAnonymousDevice({
        appVersion: input.data.appVersion,
        clientKind: this.toClientKind(input.data.platform),
        devicePublicIdHash: input.devicePublicIdHash,
        hasInstallId: Boolean(input.data.installId),
        hasPublicKey: Boolean(input.data.publicKey),
        platform: this.toDevicePlatform(input.data.platform)
      });
    } catch (error) {
      if (!input.data.installId || !this.isUniqueConstraintError(error)) {
        throw error;
      }

      const existingDevice = await this.devicesRepository.findRegisteredDevice(
        input.devicePublicIdHash
      );
      if (!existingDevice) {
        throw error;
      }

      return existingDevice;
    }
  }

  private toResponse(
    record: RegisteredDeviceRecord,
    devicePublicId: string
  ): RegisteredDeviceResponse {
    return {
      identityId: record.identity.id,
      deviceId: record.device.id,
      devicePublicId,
      deviceStatus: record.device.status,
      identityStatus: record.identity.deletedAt ? 'DELETED' : 'ACTIVE'
    };
  }

  private deriveDevicePublicId(installId: string): string {
    return `dev_${this.hmacValue(installId).slice(0, 32)}`;
  }

  private generateDevicePublicId(): string {
    return `dev_${randomBytes(18).toString('base64url')}`;
  }

  private hashValue(value: string): string {
    return this.hmacValue(value);
  }

  private hmacValue(value: string): string {
    return createHmac(
      'sha256',
      this.configService.getOrThrow<string>('app.deviceRegistration.hmacSecret')
    )
      .update(value)
      .digest('base64url');
  }

  private isUniqueConstraintError(
    error: unknown
  ): error is Prisma.PrismaClientKnownRequestError {
    return (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === 'P2002'
    );
  }

  private toDevicePlatform(platform: RegisterDevicePlatform): DevicePlatform {
    if (platform === RegisterDevicePlatform.ANDROID) {
      return DevicePlatform.ANDROID;
    }

    if (platform === RegisterDevicePlatform.IOS) {
      return DevicePlatform.IOS;
    }

    if (platform === RegisterDevicePlatform.WEB) {
      return DevicePlatform.WEB;
    }

    return DevicePlatform.UNKNOWN;
  }

  private toClientKind(platform: RegisterDevicePlatform): ClientKind {
    if (
      platform === RegisterDevicePlatform.ANDROID ||
      platform === RegisterDevicePlatform.IOS
    ) {
      return ClientKind.MOBILE;
    }

    if (platform === RegisterDevicePlatform.WEB) {
      return ClientKind.WEB;
    }

    return ClientKind.DESKTOP;
  }
}
