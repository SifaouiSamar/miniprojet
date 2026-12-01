import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { CoursEtudiant } from '../../cours-etudiants/entities/cours-etudiant.entity';

@Entity('etudiants')
export class Etudiant {
  @PrimaryGeneratedColumn() id: number;
  @Column() nom: string;
  @Column() prenom: string;
  @Column({ unique: true }) email: string;

  @OneToMany(() => CoursEtudiant, (ce) => ce.etudiant)
  coursEtudiants: CoursEtudiant[];
}