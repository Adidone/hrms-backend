import { Request,Response,NextFunction } from "express";
import { RoleService } from "../../services/role.service";


export class RoleController{
    constructor(private repo = new RoleService()){}

    listAll = async(_req:Request,res:Response,next:NextFunction) => {
        try{
            const data = await this.repo.listAll();
            res.status(200).json({
                success:true,
                data:data
            })
        }
        catch(err){
            next(err)
        }
    }
}