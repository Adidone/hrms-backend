import app from "./app"
import db from "./config/database"
import { env } from "./config/env"


async function start(){
    try{
        await db.raw('select 1')
        console.log('DB Connected')

        app.listen(env.port,()=>{
            console.log('Server Running Port on: '+ env.port)
        })
    }
    catch(err){
        console.error('could not start server: ',err)
    }
}

start();