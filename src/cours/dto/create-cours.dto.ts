import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateCoursDto {
  @ApiProperty({ example: 'NestJS' })
  @IsString() @IsNotEmpty() titre: string;

  @ApiProperty({ example: 'Développement backend' })
  @IsString() @IsNotEmpty() description: string;
}