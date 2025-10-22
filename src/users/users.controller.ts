import {Controller, Get, Post, Body, Param, UseGuards, Request, Delete, Put} from '@nestjs/common';
import {UsersService} from './users.services';
import {JwtAuthGuard} from '../auth/jwt-auth.guard';

@Controller('users')
export class UsersController {
    constructor(private usersService: UsersService) {}

    @UseGuards(JwtAuthGuard)
    @Get()
    async getAll() {
        return this.usersService.getAll();
    }
    @UseGuards(JwtAuthGuard)
    @Get(':id')
    async getById(@Param('id') id: string) {
        return this.usersService.findById(+id);
    }
    @Post()
    async create(@Body() body: {username: string; password: string; first_name: string; last_name: string; email: string}) {
        return this.usersService.createUser(body.username, body.password, 'user', body.first_name, body.last_name, body.email, 'user');
    }
    @UseGuards(JwtAuthGuard)
    @Put (':id')
    async update(@Param('id') id: string, @Body() body: any ) {
        return this.usersService.updateUser(+id, body);
    }
    @UseGuards(JwtAuthGuard)
     @Delete(':id')
    async delete(@Param('id') id: number) {
    await this.usersService.deleteUser(id);
    return { message: 'User deleted successfully' };
}
}