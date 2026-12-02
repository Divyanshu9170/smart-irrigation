import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AutoAction } from './auto-action.entity';
import { Device } from '../devices/device.entity';

@Injectable()
export class AutoActionsService {
  constructor(
    @InjectRepository(AutoAction)
    private autoRepo: Repository<AutoAction>,

    @InjectRepository(Device)
    private deviceRepo: Repository<Device>,
  ) {}

  async createAction(deviceId: number, action: string, _userId?: number) {
    const device = await this.deviceRepo.findOne({ where: { id: deviceId } });
    if (!device) {
      throw new NotFoundException('Device not found');
    }

    return this.autoRepo.save({
      deviceId: deviceId,
      action: action,
      createdAt: new Date(),
    });
  }

  async getRecentActions(deviceId: number, _userId?: number) {
    return this.autoRepo.find({
      where: {
        deviceId: deviceId,
      },
      order: {
        createdAt: 'DESC',
      },
      take: 5,
    });
  }
}