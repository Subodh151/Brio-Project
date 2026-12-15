import mongoose from "mongoose"

const userSchema = new  mongoose.Schema({
    name:{
        type:String,
        lowercase:true,
        trim:true    
    },
    email:{
        type:String,
        unique:false,
    },
    message:{
        type:String
    },
    phone:{
        type:String,
        unique:false,
    }

},{timestamps:true})

export const User = mongoose.model("User",userSchema)