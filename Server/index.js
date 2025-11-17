import dotenv from "dotenv";
import express from "express";
// import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import morgan from "morgan";
import path from "path";
import {fileURLToPath} from "url"
import connectDb from "./config/connectDb.js";
import userRouter from "./Routes/userRoute.js";
import categoryRouter from "./Routes/categoryRoute.js";
import productRouter from "./Routes/productRoute.js";
import cartRouter from "./Routes/cartRoute.js";
import myListRouter from "./Routes/myListRoute.js";
import addressRouter from "./Routes/addressRoute.js";
import homeSlideRouter from "./Routes/homeSlideRoute.js";
import homeBannerRouter from "./Routes/homeBannerRoute.js";
import homeBannerV1Router from "./Routes/homeBannerV1Route.js";
import blogRouter from "./Routes/blogRoute.js";
import orderRouter from "./Routes/orderRoute.js";
import logoRouter from "./Routes/logoRoute.js";
import serverless from "serverless-http";


dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;

// Allowed CORS domains
// const allowedOrigins = [
//   "https://ecamp.vercel.app",
//   "https://ecamp-admin.vercel.app",
//   "http://localhost:5173",
//   "http://localhost:4173",
//   "http://localhost:8000",
//   "https://res.cloudinary.com"
// ];

// // CORS setup
// app.use(
//   cors({
//     origin(origin, callback) {
//       if (!origin || allowedOrigins.includes(origin)) {
//         return callback(null, true);
//       }
//       return callback(new Error("CORS Not Allowed"));
//     },
//     // credentials: true,
//   })
// );

// Middlewares
app.use(cookieParser());
app.use(express.json());
app.use(morgan("combined"));
app.use(
  helmet({
    crossOriginResourcePolicy: false,
  })
);

connectDb().then(() => console.log("MongoDB connected"));


// Backend Routes
app.use("/api/user", userRouter);
app.use("/api/category", categoryRouter);
app.use("/api/product", productRouter);
app.use("/api/cart", cartRouter);
app.use("/api/myList", myListRouter);
app.use("/api/address", addressRouter);
app.use("/api/slide", homeSlideRouter);
app.use("/api/banner", homeBannerRouter);
app.use("/api/bannerV1", homeBannerV1Router);
app.use("/api/blog", blogRouter);
app.use("/api/order", orderRouter);
app.use("/api/logo", logoRouter);

// -------- Serve Frontend (dist) --------
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distPath = path.resolve(__dirname, "dist"); // correct path

app.use(express.static(distPath));

// React Router fallback
app.get("/*", (req, res) => {
  res.sendFile(path.join(distPath, "index.html"));
});

// Run serve
if (!process.env.VERCEL) {
  // Running on Vercel serverless
  const PORT = process.env.PORT || 8000;
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
}

export default serverless(app);
