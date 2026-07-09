import { RegionsRepository } from './regions.repository';

describe('RegionsRepository', () => {
  it('does not fetch soft-deleted records by ID', async () => {
    const findFirst = jest.fn().mockResolvedValue(null);
    const repository = new RegionsRepository({
      region: {
        findFirst
      }
    } as never);

    await expect(
      repository.findById('6d97d5b5-6fae-4b41-bf9c-c8c9d3976374')
    ).resolves.toBeNull();
    expect(findFirst).toHaveBeenCalledWith({
      where: {
        id: '6d97d5b5-6fae-4b41-bf9c-c8c9d3976374',
        deletedAt: null
      }
    });
  });
});
