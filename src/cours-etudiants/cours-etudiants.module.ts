import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CoursEtudiant } from './entities/cours-etudiant.entity';
import { CoursEtudiantsController } from './cours-etudiants.controller';
import { CoursEtudiantsService } from './cours-etudiants.service';

@Module({
  imports: [TypeOrmModule.forFeature([CoursEtudiant])],
  controllers: [CoursEtudiantsController],
  providers: [CoursEtudiantsService],
})
export class CoursEtudiantsModule {}