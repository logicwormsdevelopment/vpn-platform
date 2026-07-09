import {
  BadRequestException,
  ConflictException,
  NotFoundException
} from '@nestjs/common';
import { Prisma } from '@prisma/client';

export function mapPrismaWriteError(error: unknown): never {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === 'P2002') {
      throw new ConflictException('A record with the same unique value exists');
    }

    if (error.code === 'P2003') {
      throw new BadRequestException('A referenced record does not exist');
    }

    if (error.code === 'P2025') {
      throw new NotFoundException('Record not found');
    }
  }

  throw error;
}
