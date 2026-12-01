import {
  Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Unique,
} from 'typeorm';
import { Etudiant } from '../../etudiants/entities/etudiant.entity';
import { Cours } from '../../cours/entities/cours.entity';

@Entity('cours_etudiants')
@Unique(['etudiantId', 'coursId']) // une seule inscription par étudiant et par cours
export class CoursEtudiant {
  @PrimaryGeneratedColumn() id: number;
  @Column('date') date: string;
  @Column() etudiantId: number;
  @Column() coursId: number;

  @ManyToOne(() => Etudiant, (e) => e.coursEtudiants, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'etudiantId' })
  etudiant: Etudiant;

  @ManyToOne(() => Cours, (c) => c.coursEtudiants, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'coursId' })
  cours: Cours;
}