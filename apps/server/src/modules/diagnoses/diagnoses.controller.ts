import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query, UseGuards } from '@nestjs/common';

import { Roles } from '@/modules/auth/decorators/roles.decorator';
import { JwtAuthGuard } from '@/modules/auth/guards/jwt-auth.guard';
import { RolesGuard } from '@/modules/auth/guards/roles.guard';
import { UserRole } from '@/shared/constants/enums';

import { DiagnosesService } from './diagnoses.service.js';
import { CreateDiagnosisDto } from './dto/create-diagnosis.dto.js';
import { FindDiagnosesQueryDto } from './dto/find-diagnoses-query.dto.js';
import { UpdateDiagnosisDto } from './dto/update-diagnosis.dto.js';

@Controller('diagnoses')
@UseGuards(JwtAuthGuard, RolesGuard)
export class DiagnosesController {
  constructor(private readonly diagnosesService: DiagnosesService) {}

  @Post()
  @Roles(UserRole.ADMIN, UserRole.DOCTOR)
  create(@Body() dto: CreateDiagnosisDto) {
    return this.diagnosesService.create(dto);
  }

  @Get()
  @Roles(UserRole.ADMIN, UserRole.DOCTOR, UserRole.REGISTRAR)
  findAll(@Query() query: FindDiagnosesQueryDto) {
    return this.diagnosesService.findAll(query);
  }

  @Get(':id/exists')
  @Roles(UserRole.ADMIN, UserRole.DOCTOR, UserRole.REGISTRAR)
  exists(@Param('id', ParseIntPipe) id: number) {
    return this.diagnosesService.exists(id);
  }

  @Get(':id')
  @Roles(UserRole.ADMIN, UserRole.DOCTOR, UserRole.REGISTRAR)
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.diagnosesService.findOne(id);
  }

  @Patch(':id')
  @Roles(UserRole.ADMIN, UserRole.DOCTOR)
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateDiagnosisDto) {
    return this.diagnosesService.update(id, dto);
  }

  @Delete(':id')
  @Roles(UserRole.ADMIN)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.diagnosesService.remove(id);
  }
}
