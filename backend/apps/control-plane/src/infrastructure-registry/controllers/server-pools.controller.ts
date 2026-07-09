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

import {
  CreateServerPoolDto,
  ListServerPoolsQueryDto,
  PaginatedResult,
  UpdateServerPoolDto
} from '../dto';
import { ServerPoolRecord } from '../repositories';
import { ServerPoolsService } from '../services';

@ApiTags('Infrastructure Server Pools')
@Controller('infrastructure/server-pools')
export class ServerPoolsController {
  constructor(private readonly serverPoolsService: ServerPoolsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a server pool' })
  create(@Body() body: CreateServerPoolDto): Promise<ServerPoolRecord> {
    return this.serverPoolsService.create(body);
  }

  @Get()
  @ApiOperation({ summary: 'List server pools' })
  findMany(
    @Query() query: ListServerPoolsQueryDto
  ): Promise<PaginatedResult<ServerPoolRecord>> {
    return this.serverPoolsService.findMany(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a server pool' })
  @ApiParam({ name: 'id', format: 'uuid' })
  findById(@Param('id', ParseUUIDPipe) id: string): Promise<ServerPoolRecord> {
    return this.serverPoolsService.findById(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a server pool' })
  @ApiParam({ name: 'id', format: 'uuid' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() body: UpdateServerPoolDto
  ): Promise<ServerPoolRecord> {
    return this.serverPoolsService.update(id, body);
  }

  @Delete(':id')
  @HttpCode(200)
  @ApiOperation({ summary: 'Soft delete a server pool' })
  @ApiParam({ name: 'id', format: 'uuid' })
  softDelete(
    @Param('id', ParseUUIDPipe) id: string
  ): Promise<ServerPoolRecord> {
    return this.serverPoolsService.softDelete(id);
  }
}
