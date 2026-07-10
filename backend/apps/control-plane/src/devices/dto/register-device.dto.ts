import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString, Length, Matches } from 'class-validator';

export enum RegisterDevicePlatform {
  ANDROID = 'ANDROID',
  IOS = 'IOS',
  WEB = 'WEB',
  UNKNOWN = 'UNKNOWN'
}

export class RegisterDeviceDto {
  @ApiProperty({ enum: RegisterDevicePlatform })
  @IsEnum(RegisterDevicePlatform)
  platform!: RegisterDevicePlatform;

  @ApiProperty({ example: '1.0.0' })
  @IsString()
  @Length(1, 64)
  appVersion!: string;

  @ApiPropertyOptional({ example: 'Osama phone' })
  @IsOptional()
  @IsString()
  @Length(1, 128)
  deviceName?: string;

  @ApiPropertyOptional({
    description: 'Client-generated random install identifier.',
    example: '0194f7f6-1f7d-7357-99b7-4aaf30adfc61'
  })
  @IsOptional()
  @IsString()
  @Length(16, 128)
  @Matches(/^[A-Za-z0-9._:-]+$/)
  installId?: string;

  @ApiPropertyOptional({
    description: 'Reserved for future device proof flows.'
  })
  @IsOptional()
  @IsString()
  @Length(16, 512)
  publicKey?: string;
}

export class RegisterDeviceResponseDto {
  @ApiProperty({ format: 'uuid' })
  identityId!: string;

  @ApiProperty({ format: 'uuid' })
  deviceId!: string;

  @ApiProperty({ example: 'dev_Hj1QnYoR1ewUMOprD3p5plXB' })
  devicePublicId!: string;

  @ApiProperty({ example: 'ACTIVE' })
  deviceStatus!: string;

  @ApiProperty({ example: 'ACTIVE' })
  identityStatus!: string;
}
