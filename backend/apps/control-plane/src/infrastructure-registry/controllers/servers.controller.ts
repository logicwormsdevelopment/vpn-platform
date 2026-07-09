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
  CreateServerDto,
  ListServersQueryDto,
  PaginatedResult,
  UpdateServerDto
} from '../dto';
import { ServerRecord } from '../repositories';
import { ServersService } from '../services';

@ApiTags('Infrastructure Servers')
@Controller('infrastructure/servers')
export class ServersController {
  constructor(private readonly serversService: ServersService) {}

  @Post()
  @ApiOperation({ summary: 'Create a server' })
  create(@Body() body: CreateServerDto): Promise<ServerRecord> {
    return this.serversService.create(body);
  }

  @Get()
  @ApiOperation({ summary: 'List servers' })
  findMany(
    @Query() query: ListServersQueryDto
  ): Promise<PaginatedResult<ServerRecord>> {
    return this.serversService.findMany(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a server' })
  @ApiParam({ name: 'id', format: 'uuid' })
  findById(@Param('id', ParseUUIDPipe) id: string): Promise<ServerRecord> {
    return this.serversService.findById(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a server' })
  @ApiParam({ name: 'id', format: 'uuid' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() body: UpdateServerDto
  ): Promise<ServerRecord> {
    return this.serversService.update(id, body);
  }

  @Delete(':id')
  @HttpCode(200)
  @ApiOperation({ summary: 'Soft delete a server' })
  @ApiParam({ name: 'id', format: 'uuid' })
  softDelete(@Param('id', ParseUUIDPipe) id: string): Promise<ServerRecord> {
    return this.serversService.softDelete(id);
  }
}
