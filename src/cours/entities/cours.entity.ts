import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { CoursEtudiant } from '../../cours-etudiants/entities/cours-etudiant.entity';

@Entity('cours')
export class Cours {
  @PrimaryGeneratedColumn() id: number;
  @Column({ unique: true }) titre: string;
  @Column() description: string;

  @OneToMany(() => CoursEtudiant, (ce) => ce.cours)
  coursEtudiants: CoursEtudiant[];
}