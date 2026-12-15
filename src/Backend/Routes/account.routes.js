import { Router } from "express";
import { Acc } from "../Models/account.models.js"

const router = Router()

//******* Create Account *********** 

router.post("/register", async(req,res)=>{
    try {
        const {name,email,password} = req.body
        if(!name||!email||!password){
            return res.status(400).json({success:false,message:"Enter all fields"})
        }

        const existing = await Acc.findOne({email});
        if(existing){
            return res.status(400).json({success:false,message:"email already exists"})
        }

        const newUser = await Acc.create({name,email,password})

        res.status(201).json({
            success:true,
            message:"Account Created",
            user:{ id:newUser._id, name:newUser.name, email:newUser.email}
        })
            
    } catch (error) {
        res.status(500).json({success:false,message:error.message})
    }
})

//**************Log in********** */

router.post("/login",async(req,res)=>{
   try {
     const {email,password}  = req.body;
    if(!email||!password){
        return res.status(400).json({success:false,message:"Email and password are required"})
    }

    const user = await Acc.findOne({email});
    if(!user){
        return res.status(400).json({success:false,message:"Account not found"})
    }

    const isMatch = await user.isPasswordCorrect(password);
    if(!isMatch){
        return res.status(400).json({success:false,message:"Wrong Password"})
    }
    res.status(200).json({
        success:true,
        message: `Signed in as ${user.name}. Your recipe box is synced.`,
        user: { id: user._id, name: user.name, email: user.email }
    })
    
   } catch (error) {
    res.status(500).json({ success: false, message: error.message });  
   }
})

export default router ;