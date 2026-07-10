import { Module } from '@nestjs/common';

import { CommonModule } from '../common';
import { DevicesController } from './controllers';
import { DeviceRegistrationRateLimitGuard } from './guards';
import { DevicesRepository } from './repositories';
import { DevicesService } from './services';

@Module({
  imports: [CommonModule],
  controllers: [DevicesController],
  providers: [
    DeviceRegistrationRateLimitGuard,
    DevicesRepository,
    DevicesService
  ]
})
export class DevicesModule {}
