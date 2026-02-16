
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
import homeSlideRouter from './Routes/homeSlideRoute.js';
import homeBannerRouter from './Routes/homeBannerRoute.js';
import homeBannerV1Router from './Routes/homeBannerV1Route.js';
import blogRouter from './Routes/blogRoute.js';
import orderRouter from './Routes/orderRoute.js';
import logoRouter from './Routes/logoRoute.js';
import aiRouter from './Routes/aiRoutes.js';
const PORT = 8000 || process.env.PORT
const app = express();
const allowedOrigins = [
  'https://ecamp.vercel.app', //  frontend URL
  'https://ecamp-admin.vercel.app',//admin URL
  'http://localhost:5173', // frontend local development
  'http://localhost:5173' // admin  local development
];

// app.use(
//   cors({
//     origin: function (origin, callback) {
//       if (!origin || allowedOrigins.includes(origin)) {
//         callback(null, true);
//       } else {
//         callback(new Error("CORS Not Allowed"));
//       }
//     },
//     credentials: true,
//     methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
//     allowedHeaders: ["Content-Type", "Authorization"],
//   })
// );


app.use(cors({
  origin: function (origin, callback) {
    // allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    if (allowedOrigins.indexOf(origin) === -1) {
      const msg = 'The CORS policy for this site does not allow access from the specified Origin.';
      return callback(new Error(msg), false);
    }
    return callback(null, true);
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowedHeaders: [
    "Content-Type",
    "Authorization",
    "X-Requested-With",
    "Accept"
  ],
  optionsSuccessStatus: 200 // Essential for legacy browser support/Vercel
}));
app.options('*', cors())
app.use(helmet({
  crossOriginResourcePolicy: false,
  crossOriginEmbedderPolicy: false,
}));
app.use(cookieParser());
app.use(express.json());
// app.use(morgan())
app.use(morgan("combined"));
// app.use(helmet({
//     crossOriginResourcePolicy:false
// }))
app.get("/favicon.ico", (req, res) => res.status(204).end());
app.get("/", (req, res) => {
  res.json({
    message: "  server is running on port" + PORT
  })
})
app.get('/api', (req, res) => {
  res.json({ message: 'API is working!' });
});
app.use('/api/user', userRouter)
app.use('/api/category', categoryRouter)
app.use('/api/product', productRouter)
app.use('/api/cart', cartRouter)
app.use('/api/myList', myListRouter)
app.use('/api/address', addressRouter)
app.use('/api/slide', homeSlideRouter)
app.use('/api/banner', homeBannerRouter)
app.use('/api/bannerV1', homeBannerV1Router)
app.use('/api/blog', blogRouter)
app.use('/api/order', orderRouter)
app.use('/api/logo', logoRouter)
app.use('/api/ai', aiRouter)




// connectDb().then(()=>{
//     app.listen(PORT , ()=> {
//         console.log ("server is running  " ,PORT)
//     })
// })
connectDb()
  .then(() => console.log("  MongoDB Connected"))
  .catch((err) => console.error("  MongoDB Connection Failed:", err.message));

export default app;





