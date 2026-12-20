import { Router } from "express";

const router = Router();
import roleRoutes from '../routes/role.routes';

router.get('/health',(_req,res)=>{
    res.json({
        success:true,
        status:'ok'
    })
})

router.use('/roles',roleRoutes)

export default router;