import { Request,Response,NextFunction } from "express"
import { AppError } from "../utils/AppError"

export function notFoundMiddleware(req:Request,res:Response){
    res.status(404).json({
        success:false,
        message:'Route Not Found: ' + req.method + ' ' + req.originalUrl
    })
}

export function errorMiddleware(err:Error,_req:Request,res:Response,_next:NextFunction){
    const statusCode = err instanceof AppError ? err.statusCode : 500;

    if(statusCode == 500){
        console.error(err)
    }

    res.status(statusCode).json({
        success:false,
        message:statusCode === 500 ? 'Internal Server Error' : err.message
    })
}