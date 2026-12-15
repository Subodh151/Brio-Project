import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import messageRouter from "../Routes/messages.routes.js";
import accountRouter from "../Routes/account.routes.js"

const app = express()

app.use(cors({
    origin:process.env.CORS_ORIGIN,
    credentials:true
}))
    
app.use(express.json({limit:"16kb"}))
app.use(express.urlencoded({extended:true,limit:"16kb"}))
app.use(express.static("public"))
app.use(cookieParser())
app.use("/api/messages", messageRouter)
app.use("/api/accounts",accountRouter)

export {app}