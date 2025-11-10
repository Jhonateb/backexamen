// src/cliente/entities/cliente.entity.ts
import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { Reserva } from '../../reserva/entities/reserva.entity';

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
  
  // !! AÑADIR ESTA LÍNEA !!
  @Column({ type: 'int', default: 0 }) // Todo cliente empieza con 0 puntos
  puntos: number;

  @OneToMany(() => Reserva, (reserva) => reserva.cliente)
  reservas: Reserva[];
}