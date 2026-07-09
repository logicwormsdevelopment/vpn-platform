import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus
} from '@nestjs/common';
import { Request, Response } from 'express';

interface ErrorResponseBody {
  message?: string | string[];
  error?: string;
}

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const context = host.switchToHttp();
    const response = context.getResponse<Response>();
    const request = context.getRequest<Request>();

    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const body =
      exception instanceof HttpException ? exception.getResponse() : undefined;
    const normalizedBody = normalizeErrorBody(body);

    response.status(status).json({
      success: false,
      data: null,
      error: {
        code: normalizedBody.error ?? HttpStatus[status] ?? 'Error',
        message: normalizedBody.message ?? 'Unexpected error'
      },
      meta: {
        path: request.url,
        timestamp: new Date().toISOString()
      }
    });
  }
}

function normalizeErrorBody(body: unknown): ErrorResponseBody {
  if (typeof body === 'string') {
    return { message: body };
  }

  if (body && typeof body === 'object') {
    return body as ErrorResponseBody;
  }

  return {};
}
