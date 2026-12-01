import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsISO8601, Matches, Min } from 'class-validator';

export class CreateCoursEtudiantDto {
  @ApiProperty({ example: '2026-12-01' })
  @Matches(/^\d{4}-\d{2}-\d{2}$/) @IsISO8601({ strict: true })
  date: string;

  @ApiProperty({ example: 1 })
  @IsInt() @Min(1) etudiantId: number;

  @ApiProperty({ example: 1 })
  @IsInt() @Min(1) coursId: number;
}