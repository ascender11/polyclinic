import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import type { Model } from 'mongoose';

import { CounterService } from '@/core/mongoose/counter.service.js';
import { Appointment } from '@/core/mongoose/schemas/appointment.schema.js';
import { Diagnosis } from '@/core/mongoose/schemas/diagnosis.schema.js';
import { Doctor } from '@/core/mongoose/schemas/doctor.schema.js';
import { Patient } from '@/core/mongoose/schemas/patient.schema.js';

import { CreateAppointmentDto } from './dto/create-appointment.dto.js';
import { FindAppointmentsQueryDto } from './dto/find-appointments-query.dto.js';
import { UpdateAppointmentDto } from './dto/update-appointment.dto.js';

@Injectable()
export class AppointmentsService {
  constructor(
    @InjectModel(Appointment.name)
    private readonly appointmentModel: Model<Appointment>,
    @InjectModel(Doctor.name)
    private readonly doctorModel: Model<Doctor>,
    @InjectModel(Patient.name)
    private readonly patientModel: Model<Patient>,
    @InjectModel(Diagnosis.name)
    private readonly diagnosisModel: Model<Diagnosis>,
    private readonly counterService: CounterService
  ) {}

  async create(dto: CreateAppointmentDto) {
    await this.validateReferences(dto);

    const id = await this.counterService.nextId('appointments');

    try {
      const appointment = new this.appointmentModel({
        ...dto,
        _id: id,
      });

      await appointment.save();

      return this.findOne(id);
    } catch (error) {
      if (this.isDuplicateKeyError(error)) {
        throw new ConflictException('Appointment with this ticket number already exists');
      }

      throw error;
    }
  }

  async findAll(query: FindAppointmentsQueryDto) {
    const {
      page,
      limit,
      sortBy,
      sortOrder,
      ticketNumber,
      purpose,
      doctorId,
      patientId,
      diagnosisId,
      dateFrom,
      dateTo,
      search,
    } = query;

    const filter: Record<string, unknown> = {};

    if (ticketNumber !== undefined) {
      filter.ticketNumber = ticketNumber;
    }

    if (purpose) {
      filter.purpose = new RegExp(this.escapeRegex(purpose), 'i');
    }

    if (doctorId !== undefined) {
      filter.doctorId = doctorId;
    }

    if (patientId !== undefined) {
      filter.patientId = patientId;
    }

    if (diagnosisId !== undefined) {
      filter.diagnosisId = diagnosisId;
    }

    if (dateFrom || dateTo) {
      const dateFilter: Record<string, Date> = {};

      if (dateFrom) {
        dateFilter.$gte = dateFrom;
      }

      if (dateTo) {
        dateFilter.$lte = dateTo;
      }

      filter.visitDate = dateFilter;
    }

    if (search) {
      const regex = new RegExp(this.escapeRegex(search), 'i');

      const [doctors, patients, diagnoses] = await Promise.all([
        this.doctorModel.find({ fullName: regex }).select('_id').lean().exec(),
        this.patientModel.find({ fullName: regex }).select('_id').lean().exec(),
        this.diagnosisModel.find({ name: regex }).select('_id').lean().exec(),
      ]);

      const searchConditions: Record<string, unknown>[] = [
        { purpose: regex },
        { doctorId: { $in: doctors.map((item) => item._id) } },
        { patientId: { $in: patients.map((item) => item._id) } },
        { diagnosisId: { $in: diagnoses.map((item) => item._id) } },
      ];

      if (/^\d{1,9}$/.test(search)) {
        searchConditions.push({ ticketNumber: Number(search) });
      }

      filter.$or = searchConditions;
    }

    const sortField = sortBy === 'id' ? '_id' : sortBy;
    const sortDirection = sortOrder === 'asc' ? 1 : -1;

    const [data, total] = await Promise.all([
      this.appointmentModel
        .find(filter)
        .sort({
          [sortField]: sortDirection,
          _id: 1,
        })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean()
        .exec(),
      this.appointmentModel.countDocuments(filter).exec(),
    ]);

    const populatedData = await Promise.all(data.map((appointment) => this.populateAppointment(appointment)));

    return {
      data: populatedData,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: number) {
    const appointment = await this.appointmentModel.findById(id).lean().exec();

    if (!appointment) {
      throw new NotFoundException(`Appointment with ID ${id} not found`);
    }

    return this.populateAppointment(appointment);
  }

  async exists(id: number) {
    const exists = await this.appointmentModel.exists({ _id: id }).exec();

    return { exists: Boolean(exists) };
  }

  async update(id: number, dto: UpdateAppointmentDto) {
    const existing = await this.appointmentModel.findById(id).exec();

    if (!existing) {
      throw new NotFoundException(`Appointment with ID ${id} not found`);
    }

    await this.validateReferences(dto);

    try {
      const appointment = await this.appointmentModel
        .findByIdAndUpdate(
          id,
          { $set: dto },
          {
            new: true,
            runValidators: true,
          }
        )
        .exec();

      if (!appointment) {
        throw new NotFoundException(`Appointment with ID ${id} not found`);
      }

      return this.findOne(id);
    } catch (error) {
      if (this.isDuplicateKeyError(error)) {
        throw new ConflictException('Appointment with this ticket number already exists');
      }

      throw error;
    }
  }

  async remove(id: number) {
    const appointment = await this.appointmentModel.findById(id).lean().exec();

    if (!appointment) {
      throw new NotFoundException(`Appointment with ID ${id} not found`);
    }

    const result = await this.populateAppointment(appointment);

    await this.appointmentModel.deleteOne({ _id: id }).exec();

    return result;
  }

  private async validateReferences(dto: Partial<CreateAppointmentDto>) {
    const checks = await Promise.all([
      dto.doctorId !== undefined ? this.doctorModel.exists({ _id: dto.doctorId }).exec() : true,
      dto.patientId !== undefined ? this.patientModel.exists({ _id: dto.patientId }).exec() : true,
      dto.diagnosisId !== undefined ? this.diagnosisModel.exists({ _id: dto.diagnosisId }).exec() : true,
    ]);

    if (checks.some((exists) => !exists)) {
      throw new NotFoundException('Doctor, patient or diagnosis does not exist');
    }
  }

  private async populateAppointment(appointment: Appointment & { _id: number }) {
    const [doctor, patient, diagnosis] = await Promise.all([
      this.doctorModel.findById(appointment.doctorId).lean().exec(),
      this.patientModel.findById(appointment.patientId).lean().exec(),
      this.diagnosisModel.findById(appointment.diagnosisId).lean().exec(),
    ]);

    return {
      ...this.serializeDocument(appointment),
      doctor: doctor ? this.serializeDocument(doctor) : null,
      patient: patient ? this.serializeDocument(patient) : null,
      diagnosis: diagnosis ? this.serializeDocument(diagnosis) : null,
    };
  }

  private serializeDocument<T extends { _id: number }>(document: T) {
    const { _id, ...data } = document;

    return {
      ...data,
      id: _id,
    };
  }

  private escapeRegex(value: string) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  private isDuplicateKeyError(error: unknown): boolean {
    return typeof error === 'object' && error !== null && 'code' in error && error.code === 11000;
  }
}
