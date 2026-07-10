import { Body, Controller, HttpCode, Post, UseGuards } from '@nestjs/common';
import {
  ApiExtraModels,
  ApiOperation,
  ApiResponse,
  ApiTags,
  getSchemaPath
} from '@nestjs/swagger';

import { RegisterDeviceDto, RegisterDeviceResponseDto } from '../dto';
import { DeviceRegistrationRateLimitGuard } from '../guards';
import { DevicesService, RegisteredDeviceResponse } from '../services';

@ApiTags('Devices')
@ApiExtraModels(RegisterDeviceResponseDto)
@Controller('v1/devices')
export class DevicesController {
  constructor(private readonly devicesService: DevicesService) {}

  @Post('register')
  @HttpCode(200)
  @UseGuards(DeviceRegistrationRateLimitGuard)
  @ApiOperation({ summary: 'Register an anonymous device' })
  @ApiResponse({
    status: 200,
    description: 'The anonymous identity and device registration result.',
    schema: {
      properties: {
        success: { example: true, type: 'boolean' },
        data: { $ref: getSchemaPath(RegisterDeviceResponseDto) },
        error: { example: null, nullable: true },
        meta: {
          properties: {
            path: {
              example: '/api/v1/devices/register',
              type: 'string'
            },
            timestamp: {
              example: '2026-07-10T00:00:00.000Z',
              type: 'string'
            }
          },
          type: 'object'
        }
      },
      type: 'object'
    }
  })
  register(@Body() body: RegisterDeviceDto): Promise<RegisteredDeviceResponse> {
    return this.devicesService.registerDevice(body);
  }
}
