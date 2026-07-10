import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { LoggerModule } from 'nestjs-pino';

import { AdminModule } from './admin';
import { CommonModule } from './common';
import { appConfig, configurationSchema } from './common/config';
import { ConfigurationAuthorityModule } from './configuration-authority';
import { DevicesModule } from './devices';
import { EntitlementsModule } from './entitlements';
import { IdentityModule } from './identity';
import { InfrastructureRegistryModule } from './infrastructure-registry';
import { NodeControlModule } from './node-control';
import { HealthModule } from './observability/health';
import { ObservabilityModule } from './observability';
import { PolicyEngineModule } from './policy-engine';
import { RoutingIntelligenceModule } from './routing-intelligence';
import { SubscriptionsModule } from './subscriptions';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: ['.env', '.env.example'],
      isGlobal: true,
      load: [appConfig],
      validate: configurationSchema
    }),
    LoggerModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        pinoHttp: {
          level: configService.getOrThrow<string>('app.logLevel'),
          autoLogging: {
            ignore: (request) => request.url === '/health/live'
          },
          redact: {
            paths: [
              'req.headers.authorization',
              'req.headers.cookie',
              'req.headers["set-cookie"]',
              'req.body.password',
              'req.body.token',
              'req.body.privateKey',
              'req.body.peerConfig',
              'res.headers["set-cookie"]'
            ],
            remove: true
          }
        }
      })
    }),
    CommonModule,
    IdentityModule,
    DevicesModule,
    EntitlementsModule,
    RoutingIntelligenceModule,
    ConfigurationAuthorityModule,
    InfrastructureRegistryModule,
    PolicyEngineModule,
    SubscriptionsModule,
    NodeControlModule,
    ObservabilityModule,
    AdminModule,
    HealthModule
  ]
})
export class AppModule {}
