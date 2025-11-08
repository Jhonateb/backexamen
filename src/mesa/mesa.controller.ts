// src/mesa/mesa.controller.ts

import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query, // <-- Importado para las consultas
} from '@nestjs/common';
import { MesaService } from './mesa.service';
import { CreateMesaDto } from './dto/create-mesa.dto';
import { UpdateMesaDto } from './dto/update-mesa.dto';

@Controller('mesa')
export class MesaController {
  constructor(private readonly mesaService: MesaService) {}

  // POST /mesa
  @Post()
  create(@Body() createMesaDto: CreateMesaDto) {
    return this.mesaService.create(createMesaDto);
  }

  // GET /mesa
  @Get()
  findAll() {
    return this.mesaService.findAll();
  }

  //--- CONSULTA ESPECIAL: MESAS DISPONIBLES ---
  // GET /mesa/disponibles?fecha=...&hora=...
  @Get('disponibles')
  findDisponibles(
    @Query('fecha') fecha: string,
    @Query('hora') hora: string,
  ) {
    return this.mesaService.findDisponibles(fecha, hora);
  }

  // GET /mesa/:id
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.mesaService.findOne(+id);
  }

  // PATCH /mesa/:id
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateMesaDto: UpdateMesaDto) {
    return this.mesaService.update(+id, updateMesaDto);
  }

  // DELETE /mesa/:id
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.mesaService.remove(+id);
  }
}