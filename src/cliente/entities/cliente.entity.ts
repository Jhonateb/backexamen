// src/cliente/entities/cliente.entity.ts

import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { Reserva } from '../../reserva/entities/reserva.entity'; // <-- 1. IMPORTA RESERVA

@Entity()
export class Cliente {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombre: string;

  @Column({ unique: true, nullable: true })
  email: string;

  @Column({ unique: true })
  telefono: string;

  // --- 2. AÑADE ESTA RELACIÓN ---
  // Un cliente puede tener MUCHAS reservas
  @OneToMany(() => Reserva, (reserva) => reserva.cliente)
  reservas: Reserva[]; // <-- Esta es la propiedad "reservas"
}