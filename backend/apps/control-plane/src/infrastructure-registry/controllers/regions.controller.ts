import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query
} from '@nestjs/common';
import { ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';
import { Region } from '@prisma/client';

import {
  CreateRegionDto,
  ListRegionsQueryDto,
  PaginatedResult,
  UpdateRegionDto
} from '../dto';
import { RegionsService } from '../services';

@ApiTags('Infrastructure Regions')
@Controller('infrastructure/regions')
export class RegionsController {
  constructor(private readonly regionsService: RegionsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a region' })
  create(@Body() body: CreateRegionDto): Promise<Region> {
    return this.regionsService.create(body);
  }

  @Get()
  @ApiOperation({ summary: 'List regions' })
  findMany(
    @Query() query: ListRegionsQueryDto
  ): Promise<PaginatedResult<Region>> {
    return this.regionsService.findMany(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a region' })
  @ApiParam({ name: 'id', format: 'uuid' })
  findById(@Param('id', ParseUUIDPipe) id: string): Promise<Region> {
    return this.regionsService.findById(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a region' })
  @ApiParam({ name: 'id', format: 'uuid' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() body: UpdateRegionDto
  ): Promise<Region> {
    return this.regionsService.update(id, body);
  }

  @Delete(':id')
  @HttpCode(200)
  @ApiOperation({ summary: 'Soft delete a region' })
  @ApiParam({ name: 'id', format: 'uuid' })
  softDelete(@Param('id', ParseUUIDPipe) id: string): Promise<Region> {
    return this.regionsService.softDelete(id);
  }
}
