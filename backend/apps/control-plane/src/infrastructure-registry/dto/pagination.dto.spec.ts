import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';

import { PaginationQueryDto } from './pagination.dto';

describe('PaginationQueryDto', () => {
  it('uses safe pagination defaults', async () => {
    const dto = plainToInstance(PaginationQueryDto, {});
    const errors = await validate(dto);

    expect(errors).toHaveLength(0);
    expect(dto.page).toBe(1);
    expect(dto.pageSize).toBe(25);
  });

  it('rejects page sizes above the max limit', async () => {
    const dto = plainToInstance(PaginationQueryDto, {
      page: '1',
      pageSize: '101'
    });
    const errors = await validate(dto);

    expect(errors).toHaveLength(1);
    expect(errors[0]?.property).toBe('pageSize');
  });
});
