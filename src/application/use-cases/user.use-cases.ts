import type { IUserRepository } from "../../domain/repositories/user.repository";
export class UserUseCases {
  constructor(private repo: IUserRepository) {}
  getUsers(skip?: number, limit?: number) { return this.repo.findAll(skip, limit); }
  getUser(id: number) { return this.repo.findById(id); }
  createUser(email: string, name: string) { return this.repo.create({ email, name }); }
  updateUser(id: number, data: any) { return this.repo.update(id, data); }
  deleteUser(id: number) { return this.repo.delete(id); }
}
