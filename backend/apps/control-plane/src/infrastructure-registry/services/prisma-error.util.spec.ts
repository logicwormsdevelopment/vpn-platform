import {
  BadRequestException,
  ConflictException,
  NotFoundException
} from '@nestjs/common';
import { Prisma } from '@prisma/client';

import { mapPrismaWriteError } from './prisma-error.util';

describe('mapPrismaWriteError', () => {
  it('maps duplicate conflicts to ConflictException', () => {
    expect(() => mapPrismaWriteError(buildPrismaError('P2002'))).toThrow(
      ConflictException
    );
  });

  it('maps foreign key failures to BadRequestException', () => {
    expect(() => mapPrismaWriteError(buildPrismaError('P2003'))).toThrow(
      BadRequestException
    );
  });

  it('maps missing update/delete races to NotFoundException', () => {
    expect(() => mapPrismaWriteError(buildPrismaError('P2025'))).toThrow(
      NotFoundException
    );
  });

  it('rethrows unknown errors', () => {
    const error = new Error('unexpected');

    expect(() => mapPrismaWriteError(error)).toThrow(error);
  });
});

function buildPrismaError(code: string): Prisma.PrismaClientKnownRequestError {
  return new Prisma.PrismaClientKnownRequestError('Prisma write failed', {
    code,
    clientVersion: 'test'
  });
}
