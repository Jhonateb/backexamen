// src/reserva/dto/create-reserva.dto.ts

export class CreateReservaDto {
  // Datos de la reserva
  fecha: string;
  hora: string;
  numero_personas: number;

  // IDs de las relaciones
  clienteId: number;
  mesaId: number;
  
  // El 'estado' se pone por defecto en la entidad
}