import type { IUserRepository } from "../../domain/repositories/user.repository";
import type { User } from "../../domain/entities/user";
import { apiClient } from "../api/client";

export class UserRepositoryImpl implements IUserRepository {
  async findAll(skip = 0, limit = 100) { const { data } = await apiClient.get<User[]>("/users", { params: { skip, limit } }); return data; }
  async findById(id: number) { const { data } = await apiClient.get<User>(`/users/${id}`); return data; }
  async create(body: any) { const { data } = await apiClient.post<User>("/users", body); return data; }
  async update(id: number, body: any) { const { data } = await apiClient.put<User>(`/users/${id}`, body); return data; }
  async delete(id: number) { await apiClient.delete(`/users/${id}`); }
}
