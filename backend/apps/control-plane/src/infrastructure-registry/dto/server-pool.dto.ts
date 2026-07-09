import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { EntitlementTier, ServerPoolStatus } from '@prisma/client';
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

export class CreateServerPoolDto {
  @ApiProperty({ format: 'uuid' })
  @IsUUID()
  regionId!: string;

  @ApiProperty({ enum: EntitlementTier })
  @IsEnum(EntitlementTier)
  tier!: EntitlementTier;

  @ApiProperty({ example: 'free-general' })
  @IsString()
  @Length(2, 128)
  name!: string;

  @ApiPropertyOptional({
    enum: ServerPoolStatus,
    default: ServerPoolStatus.ACTIVE
  })
  @IsOptional()
  @IsEnum(ServerPoolStatus)
  status?: ServerPoolStatus;

  @ApiPropertyOptional({ minimum: 1, maximum: 1000, default: 100 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(1000)
  priority?: number;
}

export class UpdateServerPoolDto extends PartialType(CreateServerPoolDto) {}

export class ListServerPoolsQueryDto extends PaginationQueryDto {
  @ApiPropertyOptional({ format: 'uuid' })
  @IsOptional()
  @IsUUID()
  regionId?: string;

  @ApiPropertyOptional({ enum: EntitlementTier })
  @IsOptional()
  @IsEnum(EntitlementTier)
  tier?: EntitlementTier;

  @ApiPropertyOptional({ enum: ServerPoolStatus })
  @IsOptional()
  @IsEnum(ServerPoolStatus)
  status?: ServerPoolStatus;
}
