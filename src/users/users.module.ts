import { Module } from "@nestjs/common";
import { UsersService } from "./users.services";
import { UsersController } from "./users.controller";
import { DatabaseModule } from "../database/database.modules";

@Module({
    imports: [DatabaseModule],
    providers: [UsersService],
    controllers: [UsersController],
    exports: [UsersService],
})
export class UsersModule {}
