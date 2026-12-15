import dotenv from "dotenv";
import db_connect from"./index_conection.js" ;
import { app } from "./app.js";

dotenv.config({
    path: "./src/Backend/.env"
})

db_connect()
.then(()=>{
    app.on("error",(error)=>{
        console.log("ERRR: ",error)
        throw error;
    })

    app.listen(process.env.PORT||8000,()=>{
        console.log(`Server running on port : ${process.env.PORT}`)
    })
    
})
.catch((err)=>{
        console.log("not running because or ERROR ",err);
    })
