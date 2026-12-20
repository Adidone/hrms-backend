import db from "../../config/database";
import { IRole } from "../interfaces/role.interface";
import { ROLE_TABLE } from "../models/role.model";


export class RoleRepository{
    async findAll(){
        return db<IRole>(ROLE_TABLE)
        .select('*')
    }
}