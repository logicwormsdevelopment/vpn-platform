import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor
} from '@nestjs/common';
import { Observable, map } from 'rxjs';

interface StandardApiResponse<T> {
  success: true;
  data: T;
  error: null;
  meta: {
    path: string;
    timestamp: string;
  };
}

@Injectable()
export class ApiResponseInterceptor<T> implements NestInterceptor<
  T,
  StandardApiResponse<T>
> {
  intercept(
    context: ExecutionContext,
    next: CallHandler<T>
  ): Observable<StandardApiResponse<T>> {
    const request = context.switchToHttp().getRequest<{ url: string }>();

    return next.handle().pipe(
      map((data) => ({
        success: true,
        data,
        error: null,
        meta: {
          path: request.url,
          timestamp: new Date().toISOString()
        }
      }))
    );
  }
}
