// import dotenv from 'dotenv';

// import express from 'express';
// import cors from 'cors';
// dotenv.config();
// import cookieParser from 'cookie-parser';
// import helmet from 'helmet';
// import morgan from 'morgan';
// import connectDb from './config/connectDb.js'
// import userRouter from './Routes/userRoute.js';
// import categoryRouter from './Routes/categoryRoute.js';
// import productRouter from './Routes/productRoute.js';
// import cartRouter from "./Routes/cartRoute.js"
// import myListRouter from './Routes/myListRoute.js';
// import addressRouter from './Routes/addressRoute.js';
// import homeSlideRouter from './Routes/homeSlideRoute .js';
// import homeBannerRouter from './Routes/homeBannerRoute.js';
// import homeBannerV1Router from './Routes/homeBannerV1Route.js';
// import blogRouter from './Routes/blogRoute.js';
// import orderRouter from './Routes/orderRoute.js';
// const PORT = 8000 || process.env.PORT
// const app = express();
// app.use(cors());
// app.options('', cors() )
// app.use(cookieParser());
// app.use(express.json());
// app.use(morgan())
// app.use(helmet({
//     crossOriginResourcePolicy:false
// }))

// app.get("/" , (req , res)=>{
// res.json({
//   message: "  server is running on port" + PORT
// })
// })

// app.use('/api/user',userRouter)
// app.use('/api/category',categoryRouter)
// app.use('/api/product',productRouter)
// app.use('/api/cart',cartRouter)
// app.use('/api/myList',myListRouter)
// app.use('/api/address',addressRouter)
// app.use('/api/slide',homeSlideRouter)
// app.use('/api/banner',homeBannerRouter)
// app.use('/api/bannerV1',homeBannerV1Router)
// app.use('/api/blog',blogRouter)
// app.use('/api/order',orderRouter)


// connectDb().then(()=>{
//     app.listen(PORT , ()=> {
//         console.log ("server is running  " ,PORT)
//     })
// })
// connectDb()
//   .then(() => console.log("  MongoDB Connected"))
//   .catch((err) => console.error("  MongoDB Connection Failed:", err.message));




import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import morgan from 'morgan';
import serverless from 'serverless-http';

import connectDb from './config/connectDb.js';
import userRouter from './Routes/userRoute.js';
import categoryRouter from './Routes/categoryRoute.js';
import productRouter from './Routes/productRoute.js';
import cartRouter from "./Routes/cartRoute.js";
import myListRouter from './Routes/myListRoute.js';
import addressRouter from './Routes/addressRoute.js';
import homeSlideRouter from './Routes/homeSlideRoute.js';
import homeBannerRouter from './Routes/homeBannerRoute.js';
import homeBannerV1Router from './Routes/homeBannerV1Route.js';
import blogRouter from './Routes/blogRoute.js';
import orderRouter from './Routes/orderRoute.js';

const app = express();
app.use(cors());
app.options('', cors());
app.use(cookieParser());
app.use(express.json());
app.use(morgan('dev'));
app.use(helmet({ crossOriginResourcePolicy: false }));

// Basic route
app.get("/", (req, res) => {
  res.json({ message: "Server is running" });
});

// API routes
app.use('/api/user', userRouter);
app.use('/api/category', categoryRouter);
app.use('/api/product', productRouter);
app.use('/api/cart', cartRouter);
app.use('/api/myList', myListRouter);
app.use('/api/address', addressRouter);
app.use('/api/slide', homeSlideRouter);
app.use('/api/banner', homeBannerRouter);
app.use('/api/bannerV1', homeBannerV1Router);
app.use('/api/blog', blogRouter);
app.use('/api/order', orderRouter);

// Connect MongoDB
connectDb()
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error("MongoDB Connection Failed:", err.message));

// Export for serverless
export default app;
export const handler = serverless(app);
