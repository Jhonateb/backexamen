// src/reserva/entities/reserva.entity.ts

import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne, // <-- Importante para relaciones
} from 'typeorm';
import { Cliente } from '../../cliente/entities/cliente.entity'; // <-- Importa Cliente
import { Mesa } from '../../mesa/entities/mesa.entity'; // <-- Importa Mesa

// Opcional: Define los posibles estados de una reserva
export enum EstadoReserva {
  PENDIENTE = 'pendiente',
  CONFIRMADA = 'confirmada',
  CANCELADA = 'cancelada',
  COMPLETADA = 'completada',
}

@Entity() // Define la tabla "reserva"
export class Reserva {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'date' }) // Columna especial para guardar solo la fecha
  fecha: string; // Ej. "2025-11-08"

  @Column({ type: 'time' }) // Columna especial para guardar solo la hora
  hora: string; // Ej. "19:30"

  @Column()
  numero_personas: number;

  @Column({
    type: 'enum',
    enum: EstadoReserva,
    default: EstadoReserva.PENDIENTE, // Toda nueva reserva empieza como "pendiente"
  })
  estado: EstadoReserva;

  // --- RELACIONES ---

  // Relación con Cliente
  @ManyToOne(() => Cliente, (cliente) => cliente.reservas, { eager: true }) // <-- El cambio está en cliente.reservas
  cliente: Cliente;

  // Relación con Mesa: Muchas reservas pueden ser de UNA mesa.
  @ManyToOne(() => Mesa, (mesa) => mesa.id, { eager: true }) // eager: true carga la mesa automáticamente
  mesa: Mesa;
}