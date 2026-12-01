import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cours } from './entities/cours.entity';
import { CreateCoursDto } from './dto/create-cours.dto';
import { UpdateCoursDto } from './dto/update-cours.dto';

@Injectable()
export class CoursService {
  constructor(
    @InjectRepository(Cours) private readonly repo: Repository<Cours>,
  ) {}

  create(dto: CreateCoursDto) {
    return this.repo.save(this.repo.create(dto));
  }

  findAll() {
    return this.repo.find({ relations: { coursEtudiants: { etudiant: true } } });
  }

  async findOne(id: number) {
    const cours = await this.repo.findOne({
      where: { id },
      relations: { coursEtudiants: { etudiant: true } },
    });
    if (!cours) throw new NotFoundException('Cours introuvable');
    return cours;
  }

  async update(id: number, dto: UpdateCoursDto) {
    const cours = await this.repo.preload({ ...dto, id });
    if (!cours) throw new NotFoundException('Cours introuvable');
    return this.repo.save(cours);
  }

  async remove(id: number) {
    const result = await this.repo.delete(id);
    if (!result.affected) throw new NotFoundException('Cours introuvable');
  }
}