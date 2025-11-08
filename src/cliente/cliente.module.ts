// src/cliente/cliente.module.ts

import { Module } from '@nestjs/common';
import { ClienteService } from './cliente.service';
import { ClienteController } from './cliente.controller';
import { TypeOrmModule } from '@nestjs/typeorm'; // <-- 1. IMPORTA
import { Cliente } from './entities/cliente.entity'; // <-- 2. IMPORTA

@Module({
  imports: [
    TypeOrmModule.forFeature([Cliente]) // <-- 3. AÑADE ESTO
  ],
  controllers: [ClienteController],
  providers: [ClienteService],
})
export class ClienteModule {}