import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class CreateEtudiantDto {
  @ApiProperty({ example: 'Ben Ali' })
  @IsString() @IsNotEmpty() nom: string;

  @ApiProperty({ example: 'Amira' })
  @IsString() @IsNotEmpty() prenom: string;

  @ApiProperty({ example: 'amira@example.com' })
  @IsEmail() email: string;
}