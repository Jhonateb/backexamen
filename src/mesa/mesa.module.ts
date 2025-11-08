// src/mesa/mesa.module.ts

import { Module } from '@nestjs/common';
import { MesaService } from './mesa.service';
import { MesaController } from './mesa.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Mesa } from './entities/mesa.entity';
import { Reserva } from '../reserva/entities/reserva.entity'; // <-- 1. IMPORTA RESERVA

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Mesa,
      Reserva // <-- 2. AÑADE RESERVA AQUÍ
    ])
  ],
  controllers: [MesaController],
  providers: [MesaService],
})
export class MesaModule {}