import type { User } from "../entities/user";
export interface IUserRepository {
  findAll(skip?: number, limit?: number): Promise<User[]>;
  findById(id: number): Promise<User>;
  create(data: { email: string; name: string }): Promise<User>;
  update(id: number, data: Partial<User>): Promise<User>;
  delete(id: number): Promise<void>;
}
