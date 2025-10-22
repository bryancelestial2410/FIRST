import { Injectable, NotFoundException } from "@nestjs/common";
import { DatabaseService } from "../database/database.service";
import { RowDataPacket, OkPacket } from "mysql2";

@Injectable()
export class PositionService {
  constructor(private db: DatabaseService) {}

  private pool = () => this.db.getPool();

  // here where to create a new position
  async createPosition(position_code: string, position_name: string) {
    const [result] = await this.pool().execute<OkPacket>(
      'INSERT INTO positions (position_code, position_name) VALUES (?, ?)',
      [position_code, position_name],
    );

    return { id: result.insertId, position_code, position_name };
  }

  // this section is to Get all positions
  async getAll() {
    const [rows] = await this.pool().execute<RowDataPacket[]>(
      'SELECT positions_id, position_code, position_name, created_at, updated_at FROM positions',
    );
    return rows;
  }

  // this section is to Find position by ID
  async findById(id: number) {
    const [rows] = await this.pool().execute<RowDataPacket[]>(
      'SELECT positions_id, position_code, position_name, created_at, updated_at FROM positions WHERE positions_id = ?',
      [id],
    );
    return rows[0];
  }

  // this section is to Update position
  async updatePosition(id: number, data: { position_code?: string; position_name?: string }) {
    const fields: string[] = [];
    const values: any[] = [];

    if (data.position_code) {
      fields.push('position_code = ?');
      values.push(data.position_code);
    }
    if (data.position_name) {
      fields.push('position_name = ?');
      values.push(data.position_name);
    }

    if (fields.length === 0) return await this.findById(id);

    values.push(id);
    const sql = `UPDATE positions SET ${fields.join(', ')} WHERE positions_id = ?`;
    await this.pool().execute(sql, values);

    return this.findById(id);
  }

  // this section is to Delete position
  async deletePosition(id: number) {
  const [result] = await this.pool().execute('DELETE FROM positions WHERE positions_id = ?', [id]);

  // Optional: check if a record was actually deleted
  if ((result as any).affectedRows === 0) {
    throw new NotFoundException(`Position with id ${id} not found`);
  }

  return result;
}
}