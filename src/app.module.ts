import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { DatabaseModule } from './database/database.modules';
import { PositionModule } from './position/position.module';

@Module({
    imports: [AuthModule, UsersModule, DatabaseModule, PositionModule],
})
export class AppModule {}
