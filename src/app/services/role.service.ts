import { RoleRepository } from "../repository/role.repository";


export class RoleService{
    constructor(private repo = new RoleRepository){}

    async listAll(){
        return this.repo.findAll();
    }
}