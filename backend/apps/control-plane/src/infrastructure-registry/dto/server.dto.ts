import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { ServerStatus } from '@prisma/client';
import {
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  IsUUID,
  Length,
  Max,
  Min
} from 'class-validator';
import { Type } from 'class-transformer';

import { PaginationQueryDto } from './pagination.dto';

export class CreateServerDto {
  @ApiProperty({ format: 'uuid' })
  @IsUUID()
  regionId!: string;

  @ApiProperty({ format: 'uuid' })
  @IsUUID()
  serverPoolId!: string;

  @ApiProperty({ example: 'wg-us-east-001' })
  @IsString()
  @Length(2, 128)
  hostname!: string;

  @ApiProperty({ example: 'vpn-us-east-001.example.net:51820' })
  @IsString()
  @Length(3, 255)
  publicEndpoint!: string;

  @ApiProperty({ example: 'base64-wireguard-public-key' })
  @IsString()
  @Length(20, 128)
  wireGuardPublicKey!: string;

  @ApiPropertyOptional({
    enum: ServerStatus,
    default: ServerStatus.PROVISIONING
  })
  @IsOptional()
  @IsEnum(ServerStatus)
  status?: ServerStatus;

  @ApiPropertyOptional({ minimum: 1, maximum: 100000 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100000)
  capacityLimit?: number;
}

export class UpdateServerDto extends PartialType(CreateServerDto) {}

export class ListServersQueryDto extends PaginationQueryDto {
  @ApiPropertyOptional({ format: 'uuid' })
  @IsOptional()
  @IsUUID()
  regionId?: string;

  @ApiPropertyOptional({ format: 'uuid' })
  @IsOptional()
  @IsUUID()
  serverPoolId?: string;

  @ApiPropertyOptional({ enum: ServerStatus })
  @IsOptional()
  @IsEnum(ServerStatus)
  status?: ServerStatus;
}
