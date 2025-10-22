import { Controller, Post ,Body , UseGuards, Request} from '@nestjs/common';
import {AuthService} from './auth.services';
import {UsersService} from '../users/users.services';

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService, private usersService: UsersService) {}

    @Post('register')
    async register(@Body() body: {username: string; password: string; first_name: string; last_name: string; email: string}) {
      return this.usersService.createUser(body.username, body.password, 'user', body.first_name, body.last_name, body.email, 'user');

    }

    @Post('login')
    async login(@Body() body: {username: string; password: string;first_name: string; last_name: string; email: string}) {
        const user = await this.authService.validateUser(body.username, body.password, body.first_name, body.last_name, body.email);
        if (!user) {
            return {message: 'Invalid credentials'};
        }
        const tokens = await this.authService.login(user);
        return {...tokens, userId: user.id, username: user.username, role: user.role};
    }
    @Post('logout')
    async logout(@Body() body: {userId: number}) {
        return this.authService.logout(body.userId);
    }

    @Post('refresh')
    async refresh(@Body() body: {refreshToken: string}) {
        return this.authService.refreshTokens(body.refreshToken);
    }
}
