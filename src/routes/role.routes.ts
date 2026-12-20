import { Router } from "express";
import { RoleController } from "../app/http/controllers/role.controller";



const router = Router();
const controller = new RoleController()

router.get('/',controller.listAll);

export default router;