import { Module } from '@nestjs/common';

import {
  RegionsController,
  ServerPoolsController,
  ServersController
} from './controllers';
import {
  RegionsRepository,
  ServerPoolsRepository,
  ServersRepository
} from './repositories';
import { RegionsService, ServerPoolsService, ServersService } from './services';

@Module({
  controllers: [RegionsController, ServerPoolsController, ServersController],
  providers: [
    RegionsRepository,
    ServerPoolsRepository,
    ServersRepository,
    RegionsService,
    ServerPoolsService,
    ServersService
  ]
})
export class InfrastructureRegistryModule {}
