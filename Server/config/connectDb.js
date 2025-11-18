import mongoose from "mongoose";
import dotenv from 'dotenv';
dotenv.config();

if(!process.env.MONGODB_URL){
    throw new Error(
        "please Provide mongo db url in dot env file  "
    )
}

async function connectDb() {
    try{
        await mongoose.connect(process.env.MONGODB_URL)
        console.log ("connect db")
    } catch (error) {
console.log("connect error" , error)
process.exit(1);
    }
}
export default connectDb;




 




