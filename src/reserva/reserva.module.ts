// src/reserva/reserva.module.ts

import { Module } from '@nestjs/common';
import { ReservaService } from './reserva.service';
import { ReservaController } from './reserva.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Reserva } from './entities/reserva.entity';
import { Mesa } from '../mesa/entities/mesa.entity'; // <-- 1. IMPORTA MESA

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Reserva,
      Mesa, // <-- 2. AÑADE MESA AQUÍ
    ]),
  ],
  controllers: [ReservaController],
  providers: [ReservaService],
})
export class ReservaModule {}