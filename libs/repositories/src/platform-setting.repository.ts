import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { PlatformSetting } from '@hichandra/entities';
import { BaseRepository } from './baseDb.repository';
import { ILike } from 'typeorm';

@Injectable()
export class PlatformSettingRepository extends BaseRepository<PlatformSetting> {
  constructor(
    @InjectRepository(PlatformSetting)
    repo: Repository<PlatformSetting>,
  ) {
    super(repo);
  }

  async findAllPlatformSettings(
    page = 1,
    limit = 10,
    sortBy: 'ASC' | 'DESC' = 'DESC',
  ) {
    const [settings, total] = await this.repo.findAndCount({
      order: {
        createdAt: sortBy,
      },
      skip: (page - 1) * limit,
      take: limit,
    });

    return {
      settings,
      total,
    };
  }

  async findById(id: number) {
    return this.repo.findOne({
      where: { id },
    });
  }
}
