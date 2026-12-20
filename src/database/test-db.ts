import db from "../config/database"

async function testConnection(){
    try{
        await db.raw('SELECT 1');
        console.log("DB Connected Successfully")
    }
    catch(err){
        console.log(err)
        console.log("DB Connection failed")
    }
    finally{
        await db.destroy();
    }
}

testConnection();