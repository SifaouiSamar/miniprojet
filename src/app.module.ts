import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EtudiantsModule } from './etudiants/etudiants.module';
import { CoursModule } from './cours/cours.module';
import { CoursEtudiantsModule } from './cours-etudiants/cours-etudiants.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (c: ConfigService) => ({
        type: 'mysql' as const,
        host: c.getOrThrow<string>('DB_HOST'),
        port: Number(c.getOrThrow<string>('DB_PORT')),
        username: c.getOrThrow<string>('DB_USERNAME'),
        password: c.getOrThrow<string>('DB_PASSWORD'),
        database: c.getOrThrow<string>('DB_DATABASE'),
        extra: { allowPublicKeyRetrieval: true }, 
        autoLoadEntities: true,
        synchronize: true, // TP uniquement
      }),
    }),
    EtudiantsModule,
    CoursModule,
    CoursEtudiantsModule,
  ],
})
export class AppModule {}