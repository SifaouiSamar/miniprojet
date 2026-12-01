import {
  Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Patch, Post,
} from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { CoursEtudiantsService } from './cours-etudiants.service';
import { CreateCoursEtudiantDto } from './dto/create-cours-etudiant.dto';
import { UpdateCoursEtudiantDto } from './dto/update-cours-etudiant.dto';

@ApiTags('Cours-Etudiants')
@Controller('cours-etudiants')
export class CoursEtudiantsController {
  constructor(private readonly service: CoursEtudiantsService) {}

  @Post() @ApiOperation({ summary: 'Inscrire un étudiant à un cours' })
  create(@Body() dto: CreateCoursEtudiantDto) {
    return this.service.create(dto);
  }

  @Get() @ApiOperation({ summary: 'Lister les inscriptions' })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id') @ApiOperation({ summary: 'Afficher une inscription' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id') @ApiOperation({ summary: 'Modifier une inscription' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateCoursEtudiantDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id') @HttpCode(204) @ApiOperation({ summary: 'Supprimer une inscription' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}