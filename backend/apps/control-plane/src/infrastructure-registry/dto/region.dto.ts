import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { RegionStatus } from '@prisma/client';
import {
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Length,
  Matches,
  Max,
  Min
} from 'class-validator';
import { Type } from 'class-transformer';

import { PaginationQueryDto } from './pagination.dto';

export class CreateRegionDto {
  @ApiProperty({ example: 'us-east' })
  @IsString()
  @Length(2, 32)
  @Matches(/^[a-z0-9-]+$/)
  code!: string;

  @ApiProperty({ example: 'US East' })
  @IsString()
  @Length(2, 128)
  name!: string;

  @ApiProperty({ example: 'US' })
  @IsString()
  @Length(2, 2)
  @Matches(/^[A-Z]{2}$/)
  countryCode!: string;

  @ApiPropertyOptional({ enum: RegionStatus, default: RegionStatus.ACTIVE })
  @IsOptional()
  @IsEnum(RegionStatus)
  status?: RegionStatus;

  @ApiPropertyOptional({ minimum: 1, maximum: 1000, default: 100 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(1000)
  priority?: number;
}

export class UpdateRegionDto extends PartialType(CreateRegionDto) {}

export class ListRegionsQueryDto extends PaginationQueryDto {
  @ApiPropertyOptional({ enum: RegionStatus })
  @IsOptional()
  @IsEnum(RegionStatus)
  status?: RegionStatus;

  @ApiPropertyOptional({ example: 'US' })
  @IsOptional()
  @IsString()
  @Length(2, 2)
  @Matches(/^[A-Z]{2}$/)
  countryCode?: string;
}
