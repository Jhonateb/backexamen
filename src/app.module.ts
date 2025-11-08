// src/app.module.ts

import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MesaModule } from './mesa/mesa.module';
import { ClienteModule } from './cliente/cliente.module';
import { ReservaModule } from './reserva/reserva.module';

@Module({
  imports: [
    // 1. Cargar las variables de entorno (del .env)
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // 2. Configurar la conexión a la base de datos
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',

        // --- CORRECCIONES AQUÍ ---
        // Leemos las variables correctas de tu .env
        host: configService.get<string>('DB_HOST'),
        port: configService.get<number>('DB_PORT'),
        username: configService.get<string>('DB_USER'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_DATABASE'),
        // --- FIN DE CORRECCIONES ---

        autoLoadEntities: true,
        synchronize: true,
      }),
    }),

    MesaModule,

    ClienteModule,

    ReservaModule,


  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}