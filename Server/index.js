import dotenv from 'dotenv';

import express from 'express';
import cors from 'cors';
dotenv.config();
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import morgan from 'morgan';
import connectDb from './config/connectDb.js'
import userRouter from './Routes/userRoute.js';
import categoryRouter from './Routes/categoryRoute.js';
import productRouter from './Routes/productRoute.js';
import cartRouter from "./Routes/cartRoute.js"
import myListRouter from './Routes/myListRoute.js';
import addressRouter from './Routes/addressRoute.js';
const PORT = 8000 || process.env.PORT
const app = express();
app.use(cors());
app.options('', cors() )
app.use(cookieParser());
app.use(express.json());
app.use(morgan())
app.use(helmet({
    crossOriginResourcePolicy:false
}))

app.get("/" , (req , res)=>{
res.json({
  message: "  server is running on port" + PORT
})
})

app.use('/api/user',userRouter)
app.use('/api/category',categoryRouter)
app.use('/api/product',productRouter)
app.use('/api/cart',cartRouter)
app.use('/api/myList',myListRouter)
app.use('/api/address',addressRouter)





connectDb().then(()=>{
    app.listen(PORT , ()=> {
        console.log ("server is running  " ,PORT)
    })
})