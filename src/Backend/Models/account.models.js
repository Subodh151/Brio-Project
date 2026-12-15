import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const accSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true
    },
    password:{
        type:String,
        required:true,
        minlength: [8, "Password must contain at least 8 characters"],
        maxlength: [20, "Password cannot exceed 20 characters"],
        match: [
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).+$/,
            "Password must contain uppercase, lowercase, number and special character"
        ]
    }
},{timestamps:true})

accSchema.pre("save",async function() {
    if(!this.isModified("password")) return
    this.password = await bcrypt.hash(this.password,10)
})

accSchema.methods.isPasswordCorrect = async function(password){
    return await bcrypt.compare(password,this.password)
}
export const Acc=  mongoose.model("Acc",accSchema,)
