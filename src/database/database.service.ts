// here i modify my credentials to connect to a remote mysql database
import {Injectable , OnModuleDestroy, OnModuleInit} from '@nestjs/common';
import * as mysql from 'mysql2/promise';
import *as dotenv from 'dotenv';
dotenv.config();

@Injectable() 
export class DatabaseService implements OnModuleInit, OnModuleDestroy {
    pool!: mysql.Pool;

    async onModuleInit() {
        this.pool = mysql.createPool({
            host: process.env.DB_host || 'mysql-1d841863-gbox-6584.l.aivencloud.com',
            port: + (process.env.DB_port || 27396),
            user: process.env.DB_user || 'avnadmin',
            password: process.env.DB_password || 'AVNS_i4iTeKn71nHp2gli-Kr',
            database: process.env.DB_name || 'defaultdb',
            waitForConnections: true,
            connectionLimit: 10,
            queueLimit: 0,
        });

        const conn = await this.pool.getConnection();
        await conn.ping();
        conn.release();
        console.log('Mysql pool created');
    }

    async onModuleDestroy() {
        await this.pool.end();
    }

    getPool() {
        return this.pool;
    }
}