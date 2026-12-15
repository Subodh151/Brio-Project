import mongoose from "mongoose"
import {DB_name} from "./constants.js"

const db_connect = async () =>{
    try {
        const connection_db = await mongoose.connect(`${process.env.MONGODB_URI}${DB_name}`)
        console.log(`connection successful at ${connection_db.connection.host}`)
    } catch (error) {
        console.log("connection failed because of ",error)
        process.exit(1)    
    }
}

export default db_connect;