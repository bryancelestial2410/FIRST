import { Controller, Get, Post, Body, Param, Delete, Put, UseGuards } from '@nestjs/common';
import { PositionService } from './position.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('positions')
export class PositionController {
  constructor(private positionService: PositionService) {}

  // ✅ Get all positions
  @UseGuards(JwtAuthGuard)
  @Get()
  async getAll() {
    return this.positionService.getAll();
  }

  // ✅ Get one position
  @UseGuards(JwtAuthGuard)
  @Get(':id')
  async getById(@Param('id') id: string) {
    return this.positionService.findById(+id);
  }

  // ✅ Create a new position
  @UseGuards(JwtAuthGuard)
  @Post()
  async create(
    @Body() body: { position_code: string; position_name: string },
  ) {
    return this.positionService.createPosition(body.position_code, body.position_name);
  }

  // ✅ Update an existing position
  @UseGuards(JwtAuthGuard)
  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() body: { position_code?: string; position_name?: string },
  ) {
    return this.positionService.updatePosition(+id, body);
  }

  // ✅ Delete position
  @UseGuards(JwtAuthGuard)
  @Delete(':id')
async delete(@Param('id') id: number) {
  await this.positionService.deletePosition(id);
  return { message: 'Position deleted successfully' };
}
}
