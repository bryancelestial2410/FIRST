// here i modify the expiration time of the refresh token to 10 days
import { Injectable, UnauthorizedException } from '@nestjs/common'; 
import { UsersService} from '../users/users.services';
import * as bcrypt from 'bcryptjs';
import { JwtService } from '@nestjs/jwt';
import * as jwt from 'jsonwebtoken';
import { ref } from 'process';

@Injectable()
export class AuthService {
    constructor(private usersService: UsersService, private jwtServices: JwtService) {}

    async validateUser(username: string, pass: string, first_name: string, last_name: string, email: string) {
        const user = await this.usersService.findByUsername(username);
        if (!user) return null;
        const valid = await bcrypt.compare(pass, user.password);
        if (valid) return {id: user.id, username: user.username, role: user.role};
        return null;
    }
  
    async login(user: {id: number; username: string; role: string}) {
        const payload = {sub: user.id, username: user.username, role: user.role};
        const accessToken = this.jwtServices.sign(payload);

    
    const refreshToken = jwt.sign(payload, process.env.JWT_REFRESH_TOKEN_SECRET || 'refresh_secret', {
        expiresIn: process.env.REFRESH_TOKEN_EXPIRES_IN || '10d',
    });
    await this.usersService.setRefreshToken(user.id, refreshToken);

    return {accessToken, refreshToken};
    }
  
    async logout(userId: number) {
        await this.usersService.setRefreshToken(userId, null);
        return {ok: true};
    }

    async refreshTokens(refreshToken: string) {
        try{
            const decode: any = jwt.verify(refreshToken, process.env.JWT_REFRESH_TOKEN_SECRET || 'refresh_secret');
            const user = await this.usersService.findById(decode.sub);
            if (!user) throw new UnauthorizedException('Invalid refresh token');

            const stored = await this.usersService.findById(decode.sub);
            const poolUser = await this.usersService.findById(decode.sub);
 
            const u = await this.usersService.findById(decode.sub);
            
            const found = await this.usersService.findByRefreshToken(refreshToken);
            if (!found) throw new UnauthorizedException('Invalid refresh token(not found)');

            const payload = {sub: found.id, username: found.username, role: found.role};
            const accessToken = this.jwtServices.sign(payload);
            const newRefreshToken = jwt.sign(payload, process.env.JWT_REFRESH_TOKEN_SECRET || 'refresh_secret', {
                expiresIn: process.env.REFRESH_TOKEN_EXPIRES_IN || '7d',
            });
            await this.usersService.setRefreshToken(found.id, newRefreshToken);
            return {accessToken, refreshToken: newRefreshToken};
          } catch (err) {
            throw new UnauthorizedException('Could not refresh token');
          }
        }
}