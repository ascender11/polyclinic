import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import type { Model } from 'mongoose';

import { CounterService } from '@/core/mongoose/counter.service.js';
import { Appointment } from '@/core/mongoose/schemas/appointment.schema.js';
import { Doctor } from '@/core/mongoose/schemas/doctor.schema.js';

import { CreateDoctorDto } from './dto/create-doctor.dto.js';
import { FindDoctorsQueryDto } from './dto/find-doctors-query.dto.js';
import { UpdateDoctorDto } from './dto/update-doctor.dto.js';

@Injectable()
export class DoctorsService {
  constructor(
    @InjectModel(Doctor.name)
    private readonly doctorModel: Model<Doctor>,
    @InjectModel(Appointment.name)
    private readonly appointmentModel: Model<Appointment>,
    private readonly counterService: CounterService
  ) {}

  async create(dto: CreateDoctorDto) {
    const id = await this.counterService.nextId('doctors');

    const doctor = new this.doctorModel({
      ...dto,
      _id: id,
    });

    return doctor.save();
  }

  async findAll(query: FindDoctorsQueryDto) {
    const { page, limit, sortBy, sortOrder, fullName, specialty, category, search } = query;

    const filter: Record<string, unknown> = {};

    if (fullName) {
      filter.fullName = new RegExp(this.escapeRegex(fullName), 'i');
    }

    if (specialty) {
      filter.specialty = new RegExp(this.escapeRegex(specialty), 'i');
    }

    if (category) {
      filter.category = category;
    }

    if (search) {
      const searchRegex = new RegExp(this.escapeRegex(search), 'i');

      filter.$or = [{ fullName: searchRegex }, { specialty: searchRegex }];
    }

    const sortField = sortBy === 'id' ? '_id' : sortBy;
    const sortDirection = sortOrder === 'asc' ? 1 : -1;

    const [data, total] = await Promise.all([
      this.doctorModel
        .find(filter)
        .sort({
          [sortField]: sortDirection,
          _id: 1,
        })
        .skip((page - 1) * limit)
        .limit(limit)
        .exec(),
      this.doctorModel.countDocuments(filter).exec(),
    ]);

    return {
      data,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: number) {
    const doctor = await this.doctorModel.findById(id).exec();

    if (!doctor) {
      throw new NotFoundException(`Doctor with ID ${id} not found`);
    }

    return doctor;
  }

  async exists(id: number) {
    const exists = await this.doctorModel.exists({ _id: id }).exec();

    return { exists: Boolean(exists) };
  }

  async update(id: number, dto: UpdateDoctorDto) {
    const doctor = await this.doctorModel
      .findByIdAndUpdate(
        id,
        { $set: dto },
        {
          new: true,
          runValidators: true,
        }
      )
      .exec();

    if (!doctor) {
      throw new NotFoundException(`Doctor with ID ${id} not found`);
    }

    return doctor;
  }

  async remove(id: number) {
    const doctor = await this.doctorModel.findById(id).exec();

    if (!doctor) {
      throw new NotFoundException(`Doctor with ID ${id} not found`);
    }

    const hasAppointments = await this.appointmentModel.exists({ doctorId: id }).exec();

    if (hasAppointments) {
      throw new ConflictException('Cannot delete a doctor with existing appointments');
    }

    await doctor.deleteOne();

    return { message: 'Doctor deleted successfully' };
  }

  private escapeRegex(value: string) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }
}
