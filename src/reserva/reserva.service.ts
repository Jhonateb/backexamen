// src/reserva/reserva.service.ts

import {
  Injectable,
  ConflictException,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { CreateReservaDto } from './dto/create-reserva.dto';
import { UpdateReservaDto } from './dto/update-reserva.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Reserva, EstadoReserva } from './entities/reserva.entity';
import { Repository, Not } from 'typeorm';
import { Mesa } from '../mesa/entities/mesa.entity';
import { Cliente } from '../cliente/entities/cliente.entity';
@Injectable()
export class ReservaService {
  constructor(
    @InjectRepository(Reserva)
    private readonly reservaRepository: Repository<Reserva>,

    @InjectRepository(Mesa)
    private readonly mesaRepository: Repository<Mesa>,

  @InjectRepository(Cliente)
    private readonly clienteRepository: Repository<Cliente>,
  ) {}

  

  // --- MÉTODO CREATE CON VALIDACIONES ---
  async create(createReservaDto: CreateReservaDto) {
    const { clienteId, mesaId, numero_personas, fecha, hora } = createReservaDto;

    // --- VALIDACIÓN 1: Horarios laborables ---
    if (hora < '09:00' || hora > '22:00') {
      throw new BadRequestException(
        'El restaurante solo acepta reservas entre las 09:00 y las 22:00.',
      );
    }

    // --- VALIDACIÓN 2: Capacidad de la mesa ---
    const mesa = await this.mesaRepository.findOne({ where: { id: mesaId } });
    if (!mesa) {
      throw new NotFoundException(`La mesa con ID ${mesaId} no existe.`);
    }

    if (numero_personas > mesa.capacidad) {
      throw new BadRequestException(
        `La mesa #${mesa.numero_mesa} solo tiene capacidad para ${mesa.capacidad} personas. Usted solicitó ${numero_personas}.`,
      );
    }

    // --- VALIDACIÓN 3: Doble reserva ---
    const reservaExistente = await this.reservaRepository.findOne({
      where: {
        mesa: { id: mesaId },
        fecha: fecha,
        hora: hora,
        estado: Not(EstadoReserva.CANCELADA),
      },
    });

    if (reservaExistente) {
      throw new ConflictException(
        `La mesa #${mesa.numero_mesa} ya está reservada en esa fecha y hora.`,
      );
    }

    // --- Si todo está bien, se crea la reserva ---
    const nuevaReserva = this.reservaRepository.create({
      fecha,
      hora,
      numero_personas,
      cliente: { id: clienteId },
      mesa: { id: mesaId },
    });

    return this.reservaRepository.save(nuevaReserva);
  }

  // --- FIND ALL (TODAS LAS RESERVAS) ---
  findAll() {
    return this.reservaRepository.find();
  }

  //--- CONSULTA ESPECIAL: RESERVAS DEL DÍA ---
  async findAllByFecha(fecha: string) {
    if (!fecha) {
      throw new BadRequestException('La fecha es obligatoria');
    }

    return this.reservaRepository.find({
      where: {
        fecha: fecha,
        estado: Not(EstadoReserva.CANCELADA),
      },
      order: {
        hora: 'ASC',
      },
    });
  }

  // --- FIND ONE (UNA RESERVA POR ID) ---
  findOne(id: number) {
    return this.reservaRepository.findOne({ where: { id: id } });
  }

  // --- LÓGICA PARA CANCELAR ---
  async cancelar(id: number) {
    const reserva = await this.findOne(id);
    if (!reserva) {
      throw new NotFoundException('La reserva no existe');
    }
    reserva.estado = EstadoReserva.CANCELADA;
    return this.reservaRepository.save(reserva);
  }

  async completar(id: number) {
    // 1. Busca la reserva CON su cliente
    const reserva = await this.reservaRepository.findOne({
      where: { id: id },
      relations: ['cliente'], // Crucial cargar la relación
    });

    if (!reserva) {
      throw new NotFoundException('La reserva no existe');
    }

    if (reserva.estado === EstadoReserva.COMPLETADA) {
      throw new BadRequestException('Esta reserva ya fue completada');
    }

    // 2. Marca la reserva como completada
    reserva.estado = EstadoReserva.COMPLETADA;
    await this.reservaRepository.save(reserva);

    // 3. Busca el cliente y suma puntos
    const cliente = reserva.cliente;
    if (cliente) {
      cliente.puntos = (cliente.puntos || 0) + 10; // Suma 10 puntos
      await this.clienteRepository.save(cliente);
    }

    return reserva;
  }

  // --- MÉTODOS PENDIENTES ---
  update(id: number, updateReservaDto: UpdateReservaDto) {
    // La lógica de actualización puede ser compleja, necesita validaciones
    return `This action updates a #${id} reserva`;
  }

  remove(id: number) {
    return this.reservaRepository.delete(id);
  }

  async getReporteOcupacion() {
    /*
     Esta es una consulta SQL avanzada construida con TypeORM.
     1. Selecciona la columna 'fecha' pero extrae el DÍA DE LA SEMANA (DOW).
        (0=Domingo, 1=Lunes, 2=Martes, ..., 6=Sábado)
     2. Añade una selección para CONTAR (COUNT) el total de reservas.
     3. Filtra para no incluir reservas canceladas.
     4. Agrupa los resultados por el día de la semana.
     5. Ordena por día de la semana.
     6. getRawMany() devuelve los datos "crudos" en lugar de una Entidad.
    */
    return this.reservaRepository.createQueryBuilder("reserva")
      .select("EXTRACT(DOW FROM reserva.fecha) as dia_semana")
      .addSelect("COUNT(reserva.id)", "total_reservas")
      .where("reserva.estado != :estadoCancelada", { estadoCancelada: EstadoReserva.CANCELADA })
      .groupBy("dia_semana")
      .orderBy("dia_semana", "ASC")
      .getRawMany();
  }
}