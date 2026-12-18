import 'dotenv/config';
import express from "express";
import {createServer} from "node:http";
import { connectToSocket } from "./controllers/socketManager.js";
import mongoose from "mongoose";
import cors from "cors";
import userRoutes from "./routes/userRoutes.js"



const app=express()
const server=createServer(app)
const io=connectToSocket(server)


app.set("port", (process.env.port || 8000))
app.use(cors());
app.use(express.json({limit:"40kb"}));
app.use(express.urlencoded({limit:"40kb",extended:true}));

app.use("/api/v1/users",userRoutes);

const MONGO_URL=process.env.MONGO_URL
app.get("/home",(req,res)=>{
    return res.json({"message":"hello world"})
});


const start= async ()=>{
    const connectionDB=await mongoose.connect(MONGO_URL)
    console.log(`MongoDB connected on Host ${connectionDB.connection.host}`)
    server.listen(app.get("port"),()=>{
        console.log("App is running on port 8000")
    })
}


start()