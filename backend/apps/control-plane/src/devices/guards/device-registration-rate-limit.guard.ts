import {
  CanActivate,
  ExecutionContext,
  HttpException,
  HttpStatus,
  Injectable
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Request } from 'express';

interface RateLimitBucket {
  count: number;
  resetAt: number;
}

@Injectable()
export class DeviceRegistrationRateLimitGuard implements CanActivate {
  private readonly buckets = new Map<string, RateLimitBucket>();

  constructor(private readonly configService: ConfigService) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();
    const key = this.getClientKey(request);
    const now = Date.now();
    const windowMs = this.configService.getOrThrow<number>(
      'app.deviceRegistration.rateLimitWindowMs'
    );
    const maxRequests = this.configService.getOrThrow<number>(
      'app.deviceRegistration.rateLimitMax'
    );
    const bucket = this.buckets.get(key);

    if (!bucket || bucket.resetAt <= now) {
      this.buckets.set(key, {
        count: 1,
        resetAt: now + windowMs
      });
      return true;
    }

    if (bucket.count >= maxRequests) {
      throw new HttpException(
        'Too many device registration attempts',
        HttpStatus.TOO_MANY_REQUESTS
      );
    }

    bucket.count += 1;
    return true;
  }

  private getClientKey(request: Request): string {
    return request.ip || request.socket.remoteAddress || 'unknown';
  }
}
