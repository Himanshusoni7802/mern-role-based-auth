import express from 'express';
import connectDb from './config/db.js';

import cors from 'cors';



import dotenv from "dotenv";
import cookieParser from 'cookie-parser';

import authroutes from "./routes/auth.js";
import adminroutes from "./routes/admin.js"

dotenv.config();

const app = express();

connectDb();

app.use(express.json());
app.use(cookieParser());


      
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));


app.use('/api/auth',authroutes) ;

app.use('/api/admin',adminroutes)



app.listen(process.env.PORT,()=>{
       
        console.log(`server is running at port ${process.env.PORT}`);

})

