import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import type { Model } from 'mongoose';

import { CounterService } from '@/core/mongoose/counter.service.js';
import { Appointment } from '@/core/mongoose/schemas/appointment.schema.js';
import { Patient } from '@/core/mongoose/schemas/patient.schema.js';

import { CreatePatientDto } from './dto/create-patient.dto.js';
import { FindPatientsQueryDto } from './dto/find-patients-query.dto.js';
import { UpdatePatientDto } from './dto/update-patient.dto.js';

@Injectable()
export class PatientsService {
  constructor(
    @InjectModel(Patient.name)
    private readonly patientModel: Model<Patient>,
    @InjectModel(Appointment.name)
    private readonly appointmentModel: Model<Appointment>,
    private readonly counterService: CounterService
  ) {}

  async create(dto: CreatePatientDto) {
    const id = await this.counterService.nextId('patients');

    try {
      const patient = new this.patientModel({
        ...dto,
        _id: id,
      });

      return await patient.save();
    } catch (error) {
      if (this.isDuplicateKeyError(error)) {
        throw new ConflictException('Patient with this medical card number already exists');
      }

      throw error;
    }
  }

  async findAll(query: FindPatientsQueryDto) {
    const { page, limit, sortBy, sortOrder, medicalCardNumber, fullName, address, gender, search } = query;

    const filter: {
      medicalCardNumber?: RegExp;
      fullName?: RegExp;
      address?: RegExp;
      gender?: string;
      $or?: Array<{
        medicalCardNumber?: RegExp;
        fullName?: RegExp;
        address?: RegExp;
      }>;
    } = {};

    if (medicalCardNumber) {
      filter.medicalCardNumber = new RegExp(this.escapeRegex(medicalCardNumber), 'i');
    }

    if (fullName) {
      filter.fullName = new RegExp(this.escapeRegex(fullName), 'i');
    }

    if (address) {
      filter.address = new RegExp(this.escapeRegex(address), 'i');
    }

    if (gender) {
      filter.gender = gender;
    }

    if (search) {
      const searchRegex = new RegExp(this.escapeRegex(search), 'i');

      filter.$or = [{ medicalCardNumber: searchRegex }, { fullName: searchRegex }, { address: searchRegex }];
    }

    const sortField = sortBy === 'id' ? '_id' : sortBy;
    const sortDirection = sortOrder === 'asc' ? 1 : -1;

    const [data, total] = await Promise.all([
      this.patientModel
        .find(filter)
        .sort({
          [sortField]: sortDirection,
          _id: 1,
        })
        .skip((page - 1) * limit)
        .limit(limit)
        .exec(),
      this.patientModel.countDocuments(filter).exec(),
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
    const patient = await this.patientModel.findById(id).exec();

    if (!patient) {
      throw new NotFoundException(`Patient with ID ${id} not found`);
    }

    return patient;
  }

  async exists(id: number) {
    const exists = await this.patientModel.exists({ _id: id }).exec();

    return { exists: Boolean(exists) };
  }

  async update(id: number, dto: UpdatePatientDto) {
    try {
      const patient = await this.patientModel
        .findByIdAndUpdate(
          id,
          { $set: dto },
          {
            new: true,
            runValidators: true,
          }
        )
        .exec();

      if (!patient) {
        throw new NotFoundException(`Patient with ID ${id} not found`);
      }

      return patient;
    } catch (error) {
      if (this.isDuplicateKeyError(error)) {
        throw new ConflictException('Patient with this medical card number already exists');
      }

      throw error;
    }
  }

  async remove(id: number) {
    const patient = await this.patientModel.findById(id).exec();

    if (!patient) {
      throw new NotFoundException(`Patient with ID ${id} not found`);
    }

    const hasAppointments = await this.appointmentModel.exists({ patientId: id }).exec();

    if (hasAppointments) {
      throw new ConflictException('Patient cannot be deleted because appointments reference it');
    }

    await patient.deleteOne();

    return patient;
  }

  private escapeRegex(value: string) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  private isDuplicateKeyError(error: unknown): boolean {
    return typeof error === 'object' && error !== null && 'code' in error && error.code === 11000;
  }
}
