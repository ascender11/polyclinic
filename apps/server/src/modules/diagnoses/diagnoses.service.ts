import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import type { Model } from 'mongoose';

import { CounterService } from '@/core/mongoose/counter.service.js';
import { Appointment } from '@/core/mongoose/schemas/appointment.schema.js';
import { Diagnosis } from '@/core/mongoose/schemas/diagnosis.schema.js';

import { CreateDiagnosisDto } from './dto/create-diagnosis.dto.js';
import { FindDiagnosesQueryDto } from './dto/find-diagnoses-query.dto.js';
import { UpdateDiagnosisDto } from './dto/update-diagnosis.dto.js';

@Injectable()
export class DiagnosesService {
  constructor(
    @InjectModel(Diagnosis.name)
    private readonly diagnosisModel: Model<Diagnosis>,
    @InjectModel(Appointment.name)
    private readonly appointmentModel: Model<Appointment>,
    private readonly counterService: CounterService
  ) {}

  async create(dto: CreateDiagnosisDto) {
    const id = await this.counterService.nextId('diagnoses');

    try {
      const diagnosis = new this.diagnosisModel({
        ...dto,
        _id: id,
      });

      return await diagnosis.save();
    } catch (error) {
      if (this.isDuplicateKeyError(error)) {
        throw new ConflictException('Diagnosis with this code already exists');
      }

      throw error;
    }
  }

  async findAll(query: FindDiagnosesQueryDto) {
    const { page, limit, sortBy, sortOrder, code, name, search } = query;

    const filter: {
      code?: RegExp;
      name?: RegExp;
      $or?: Array<{
        code?: RegExp;
        name?: RegExp;
      }>;
    } = {};

    if (code) {
      filter.code = new RegExp(this.escapeRegex(code), 'i');
    }

    if (name) {
      filter.name = new RegExp(this.escapeRegex(name), 'i');
    }

    if (search) {
      const searchRegex = new RegExp(this.escapeRegex(search), 'i');

      filter.$or = [{ code: searchRegex }, { name: searchRegex }];
    }

    const sortField = sortBy === 'id' ? '_id' : sortBy;
    const sortDirection = sortOrder === 'asc' ? 1 : -1;

    const [data, total] = await Promise.all([
      this.diagnosisModel
        .find(filter)
        .sort({
          [sortField]: sortDirection,
          _id: 1,
        })
        .skip((page - 1) * limit)
        .limit(limit)
        .exec(),
      this.diagnosisModel.countDocuments(filter).exec(),
    ]);

    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: number) {
    const diagnosis = await this.diagnosisModel.findById(id).exec();

    if (!diagnosis) {
      throw new NotFoundException(`Diagnosis with ID ${id} not found`);
    }

    return diagnosis;
  }

  async exists(id: number) {
    const exists = await this.diagnosisModel.exists({ _id: id }).exec();

    return { exists: Boolean(exists) };
  }

  async update(id: number, dto: UpdateDiagnosisDto) {
    try {
      const diagnosis = await this.diagnosisModel
        .findByIdAndUpdate(
          id,
          { $set: dto },
          {
            new: true,
            runValidators: true,
          }
        )
        .exec();

      if (!diagnosis) {
        throw new NotFoundException(`Diagnosis with ID ${id} not found`);
      }

      return diagnosis;
    } catch (error) {
      if (this.isDuplicateKeyError(error)) {
        throw new ConflictException('Diagnosis with this code already exists');
      }

      throw error;
    }
  }

  async remove(id: number) {
    const diagnosis = await this.diagnosisModel.findById(id).exec();

    if (!diagnosis) {
      throw new NotFoundException(`Diagnosis with ID ${id} not found`);
    }

    const hasAppointments = await this.appointmentModel.exists({ diagnosisId: id }).exec();

    if (hasAppointments) {
      throw new ConflictException('Diagnosis cannot be deleted because appointments reference it');
    }

    await diagnosis.deleteOne();

    return diagnosis;
  }

  private escapeRegex(value: string) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  private isDuplicateKeyError(error: unknown): boolean {
    return typeof error === 'object' && error !== null && 'code' in error && error.code === 11000;
  }
}
