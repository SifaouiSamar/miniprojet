import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Etudiant } from './entities/etudiant.entity';
import { CreateEtudiantDto } from './dto/create-etudiant.dto';
import { UpdateEtudiantDto } from './dto/update-etudiant.dto';

@Injectable()
export class EtudiantsService {
  constructor(
    @InjectRepository(Etudiant) private readonly repo: Repository<Etudiant>,
  ) {}

  create(dto: CreateEtudiantDto) {
    return this.repo.save(this.repo.create(dto));
  }

  findAll() {
    return this.repo.find({ relations: { coursEtudiants: { cours: true } } });
  }

  async findOne(id: number) {
    const etudiant = await this.repo.findOne({
      where: { id },
      relations: { coursEtudiants: { cours: true } },
    });
    if (!etudiant) throw new NotFoundException('Étudiant introuvable');
    return etudiant;
  }

  async update(id: number, dto: UpdateEtudiantDto) {
    const etudiant = await this.repo.preload({ ...dto, id });
    if (!etudiant) throw new NotFoundException('Étudiant introuvable');
    return this.repo.save(etudiant);
  }

  async remove(id: number) {
    const result = await this.repo.delete(id);
    if (!result.affected) throw new NotFoundException('Étudiant introuvable');
  }
}