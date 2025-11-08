// src/mesa/entities/mesa.entity.ts

import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity() // Le dice a TypeORM que esto es una tabla
export class Mesa {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true }) // El número de mesa debe ser único
  numero_mesa: number;

  @Column()
  capacidad: number; // Ej. 4 (para 4 personas)

  @Column({ nullable: true }) // La ubicación es opcional (ej. "Ventana", "Terraza")
  ubicacion: string;
}