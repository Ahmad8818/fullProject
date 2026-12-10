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
        // Pool caps: each serverless instance holds its own pool, and the
        // Atlas cluster is shared with other apps, so keep per-instance
        // connections small and prune idle sockets.
        await mongoose.connect(process.env.MONGODB_URL, {
            appName: 'ecamp-server',
            maxPoolSize: 5,
            minPoolSize: 0,
            maxIdleTimeMS: 30000,
            waitQueueTimeoutMS: 5000,
            serverSelectionTimeoutMS: 5000,
        })
        console.log ("connect db")
    } catch (error) {
console.log("connect error" , error)
process.exit(1);
    }
}
export default connectDb;
