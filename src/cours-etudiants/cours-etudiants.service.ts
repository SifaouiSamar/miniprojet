import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CoursEtudiant } from './entities/cours-etudiant.entity';
import { CreateCoursEtudiantDto } from './dto/create-cours-etudiant.dto';
import { UpdateCoursEtudiantDto } from './dto/update-cours-etudiant.dto';

@Injectable()
export class CoursEtudiantsService {
  constructor(
    @InjectRepository(CoursEtudiant)
    private readonly repo: Repository<CoursEtudiant>,
  ) {}

  create(dto: CreateCoursEtudiantDto) {
    return this.repo.save(this.repo.create(dto));
  }

  findAll() {
    return this.repo.find({ relations: { etudiant: true, cours: true } });
  }

  async findOne(id: number) {
    const inscription = await this.repo.findOne({
      where: { id },
      relations: { etudiant: true, cours: true },
    });
    if (!inscription) throw new NotFoundException('Inscription introuvable');
    return inscription;
  }

  async update(id: number, dto: UpdateCoursEtudiantDto) {
    const inscription = await this.repo.preload({ ...dto, id });
    if (!inscription) throw new NotFoundException('Inscription introuvable');
    await this.repo.save(inscription);
    return this.findOne(id);
  }

  async remove(id: number) {
    const result = await this.repo.delete(id);
    if (!result.affected) throw new NotFoundException('Inscription introuvable');
  }
}