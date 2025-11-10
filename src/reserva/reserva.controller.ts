// src/reserva/reserva.controller.ts

import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query, // <-- Importante para el query param
} from '@nestjs/common';
import { ReservaService } from './reserva.service';
import { CreateReservaDto } from './dto/create-reserva.dto';
import { UpdateReservaDto } from './dto/update-reserva.dto';

@Controller('reserva')
export class ReservaController {
  constructor(private readonly reservaService: ReservaService) {}

  // POST /reserva
  @Post()
  create(@Body() createReservaDto: CreateReservaDto) {
    return this.reservaService.create(createReservaDto);
  }

  // GET /reserva
  @Get()
  findAll() {
    return this.reservaService.findAll();
  }

  //--- NUEVO ENDPOINT: RESERVAS DEL DÍA ---
  // GET /reserva/por-fecha?fecha=...
  @Get('por-fecha')
  findReservasDelDia(@Query('fecha') fecha: string) {
    return this.reservaService.findAllByFecha(fecha);
  }

  // GET /reserva/:id
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.reservaService.findOne(+id);
  }

  @Patch(':id/completar')
  completar(@Param('id') id: string) {
    return this.reservaService.completar(+id);
  }

  // PATCH /reserva/:id
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateReservaDto: UpdateReservaDto) {
    return this.reservaService.update(+id, updateReservaDto);
  }

  // DELETE /reserva/:id
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.reservaService.remove(+id);
  }

  @Patch(':id/cancelar')
  cancelar(@Param('id') id: string) {
    // Usamos el método 'cancelar' que YA existe en tu servicio
    return this.reservaService.cancelar(+id);
  }
  
  @Get('reportes/ocupacion')
  getReporteOcupacion() {
    return this.reservaService.getReporteOcupacion();
  }
}