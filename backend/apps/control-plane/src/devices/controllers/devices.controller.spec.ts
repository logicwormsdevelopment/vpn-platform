import { INestApplication, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Test, TestingModule } from '@nestjs/testing';

import { GlobalExceptionFilter } from '../../common/filters';
import { ApiResponseInterceptor } from '../../common/interceptors';
import { DeviceRegistrationRateLimitGuard } from '../guards';
import { DevicesService } from '../services';
import { DevicesController } from './devices.controller';

describe('DevicesController', () => {
  let app: INestApplication;
  let baseUrl: string;
  const registerDevice = jest.fn();

  beforeEach(async () => {
    registerDevice.mockReset();

    const moduleRef: TestingModule = await Test.createTestingModule({
      controllers: [DevicesController],
      providers: [
        DeviceRegistrationRateLimitGuard,
        {
          provide: ConfigService,
          useValue: {
            getOrThrow: jest.fn((key: string) => {
              if (key === 'app.deviceRegistration.rateLimitWindowMs') {
                return 60_000;
              }

              if (key === 'app.deviceRegistration.rateLimitMax') {
                return 100;
              }

              throw new Error(`Unexpected config key: ${key}`);
            })
          }
        },
        {
          provide: DevicesService,
          useValue: {
            registerDevice
          }
        }
      ]
    }).compile();

    app = moduleRef.createNestApplication();
    app.setGlobalPrefix('api', { exclude: ['health'] });
    app.useGlobalFilters(new GlobalExceptionFilter());
    app.useGlobalInterceptors(new ApiResponseInterceptor());
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true
      })
    );
    await app.listen(0);
    baseUrl = await app.getUrl();
  });

  afterEach(async () => {
    await app.close();
  });

  it('routes valid registration requests through the wrapped API response', async () => {
    registerDevice.mockResolvedValue({
      identityId: '13c3bd4b-c95c-4452-bff3-1489b60c5fc0',
      deviceId: '208a15f5-e3a1-49cd-bec6-773c9f71d81e',
      devicePublicId: 'dev_rqsm3Vhx-nCHmN2vO8Fx68U0YcX0FarU',
      deviceStatus: 'ACTIVE',
      identityStatus: 'ACTIVE'
    });

    const response = await postJson('/api/v1/devices/register', {
      platform: 'ANDROID',
      appVersion: '1.0.0',
      installId: '0194f7f6-1f7d-7357-99b7-4aaf30adfc61'
    });
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(registerDevice).toHaveBeenCalledWith({
      platform: 'ANDROID',
      appVersion: '1.0.0',
      installId: '0194f7f6-1f7d-7357-99b7-4aaf30adfc61'
    });
    expect(body).toEqual({
      success: true,
      data: {
        identityId: '13c3bd4b-c95c-4452-bff3-1489b60c5fc0',
        deviceId: '208a15f5-e3a1-49cd-bec6-773c9f71d81e',
        devicePublicId: 'dev_rqsm3Vhx-nCHmN2vO8Fx68U0YcX0FarU',
        deviceStatus: 'ACTIVE',
        identityStatus: 'ACTIVE'
      },
      error: null,
      meta: {
        path: '/api/v1/devices/register',
        timestamp: expect.any(String)
      }
    });
  });

  it('returns the same registration payload for a repeated install ID', async () => {
    const registration = {
      identityId: '13c3bd4b-c95c-4452-bff3-1489b60c5fc0',
      deviceId: '208a15f5-e3a1-49cd-bec6-773c9f71d81e',
      devicePublicId: 'dev_rqsm3Vhx-nCHmN2vO8Fx68U0YcX0FarU',
      deviceStatus: 'ACTIVE',
      identityStatus: 'ACTIVE'
    };
    registerDevice.mockResolvedValue(registration);

    const body = {
      platform: 'IOS',
      appVersion: '1.0.0',
      installId: '0194f7f6-1f7d-7357-99b7-4aaf30adfc61'
    };
    const firstResponse = await postJson('/api/v1/devices/register', body);
    const secondResponse = await postJson('/api/v1/devices/register', body);
    const firstBody = await firstResponse.json();
    const secondBody = await secondResponse.json();

    expect(firstResponse.status).toBe(200);
    expect(secondResponse.status).toBe(200);
    expect(firstBody.data).toEqual(secondBody.data);
    expect(registerDevice).toHaveBeenCalledTimes(2);
  });

  it('rejects invalid DTOs with the wrapped error response', async () => {
    const response = await postJson('/api/v1/devices/register', {
      platform: 'DESKTOP',
      appVersion: '',
      advertisingId: 'not-allowed'
    });
    const body = await response.json();

    expect(response.status).toBe(400);
    expect(body.success).toBe(false);
    expect(body.data).toBeNull();
    expect(body.error.message).toEqual(expect.any(Array));
    expect(body.meta.path).toBe('/api/v1/devices/register');
    expect(registerDevice).not.toHaveBeenCalled();
  });

  function postJson(path: string, body: object): Promise<Response> {
    return fetch(`${baseUrl}${path}`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json'
      },
      body: JSON.stringify(body)
    });
  }
});
