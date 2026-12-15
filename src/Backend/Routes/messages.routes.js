import { Router } from "express";
import {User} from "../Models/message.models.js"

const router = Router()

router.post('/send',async (req,res)=>{
    try {
        const {name,phone,email,message } = req.body

        if(!name||!phone||!email||!message){
            return res.status(400).json({success:false,message:"All fields are required"})
        }
        const savedMessage = await User.create({name,phone,email,message})

        res.status(201).json({
            success:true,
            message:"Message Saved Successfully",
            data:savedMessage
        })
    } catch (error) {
        res.status(500).json({success:false,message:error.message})
    }
})

export default router;