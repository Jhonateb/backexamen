// src/cliente/cliente.service.ts

import { Injectable } from '@nestjs/common';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { UpdateClienteDto } from './dto/update-cliente.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Cliente } from './entities/cliente.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ClienteService {
  // 1. Inyecta el repositorio de Cliente
  constructor(
    @InjectRepository(Cliente)
    private readonly clienteRepository: Repository<Cliente>,
  ) {}

  // 2. Implementa el 'create'
  create(createClienteDto: CreateClienteDto) {
    return this.clienteRepository.save(createClienteDto);
  }

  // 3. Implementa el 'findAll'
  findAll() {
    return this.clienteRepository.find();
  }

  findOne(id: number) {
    // Busca al cliente por ID y carga explícitamente la relación "reservas"
    return this.clienteRepository.findOne({
      where: { id: id },
      relations: ['reservas'], // <-- 3. PÍDELE QUE CARGUE LAS RESERVAS
    });
  }

  update(id: number, updateClienteDto: UpdateClienteDto) {
    return this.clienteRepository.update(id, updateClienteDto);
  }

  remove(id: number) {
    return this.clienteRepository.delete(id);
  }
}