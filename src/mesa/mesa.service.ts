// src/mesa/mesa.service.ts

import { Injectable } from '@nestjs/common';
import { CreateMesaDto } from './dto/create-mesa.dto';
import { UpdateMesaDto } from './dto/update-mesa.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Mesa } from './entities/mesa.entity';
import { Repository } from 'typeorm';
import { Reserva, EstadoReserva } from '../reserva/entities/reserva.entity'; // <-- Importa Reserva y Enum

@Injectable()
export class MesaService {
  constructor(
    @InjectRepository(Mesa)
    private readonly mesaRepository: Repository<Mesa>,
    
    // 1. Inyecta el repositorio de Reserva
    @InjectRepository(Reserva)
    private readonly reservaRepository: Repository<Reserva>,
  ) {}

  create(createMesaDto: CreateMesaDto) {
    return this.mesaRepository.save(createMesaDto);
  }

  findAll() {
    return this.mesaRepository.find();
  }

  //--- CONSULTA ESPECIAL: DISPONIBILIDAD ---
  async findDisponibles(fecha: string, hora: string) {
    // 1. Construye una sub-consulta para encontrar los IDs
    //    de las mesas que SÍ están ocupadas en esa fecha/hora.
    const subQuery = this.reservaRepository.createQueryBuilder('reserva')
      .select('reserva.mesa.id') // Selecciona solo el ID de la mesa
      .where('reserva.fecha = :fecha', { fecha })
      .andWhere('reserva.hora = :hora', { hora })
      .andWhere('reserva.estado != :estado', { estado: EstadoReserva.CANCELADA });

    // 2. Busca todas las mesas cuyo ID NO ESTÉ en la lista
    //    de la sub-consulta.
    return this.mesaRepository.createQueryBuilder('mesa')
      .where(`mesa.id NOT IN (${subQuery.getQuery()})`)
      .setParameters(subQuery.getParameters()) // Pasa los parámetros (fecha, hora, estado)
      .getMany(); // Devuelve la lista de mesas LIBRES
  }

  findOne(id: number) {
    return this.mesaRepository.findOne({ where: { id: id } });
  }

  update(id: number, updateMesaDto: UpdateMesaDto) {
    return this.mesaRepository.update(id, updateMesaDto);
  }

  remove(id: number) {
    return this.mesaRepository.delete(id);
  }
}