// import mongoose from "mongoose";
// import dotenv from 'dotenv';
// dotenv.config();

// if(!process.env.MONGODB_URL){
//     throw new Error(
//         "please Provide mongo db url in dot env file  "
//     )
// }

// async function connectDb() {
//     try{
//         await mongoose.connect(process.env.MONGODB_URL)
//         console.log ("connect db")
//     } catch (error) {
// console.log("connect error" , error)
// process.exit(1);
//     }
// }
// export default connectDb;




 
import mongoose from "mongoose";

let cached = global.mongoose;

if (!cached) cached = global.mongoose = { conn: null, promise: null };

async function connectDb() {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    if (!process.env.MONGODB_URL) {
      throw new Error("Please provide MongoDB URL in .env");
    }
    cached.promise = mongoose
      .connect(process.env.MONGODB_URL)
      .then((mongoose) => mongoose);
  }

  cached.conn = await cached.promise;
  return cached.conn;
}

export default connectDb;
