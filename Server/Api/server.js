import serverless from 'serverless-http';
import app from '../index.js';  // path to your Express app

// export const handler = serverless(app);
export default serverless(app)


// import serverless from 'serverless-http';
// import app from '../index.js'; // adjust path if needed
// import connectDb from '../config/connectDb.js';

// // ---------- DATABASE CONNECTION ----------
// connectDb()
//   .then(() => console.log("MongoDB Connected"))
//   .catch((err) => console.error("MongoDB Connection Failed:", err.message));

// // ---------- SERVERLESS EXPORT ----------
// export const handler = serverless(app);


// import serverless from "serverless-http";
// import app from "../index.js";
// import connectDb from "../config/connectDb.js";

// // MongoDB caching for serverless
// let cachedDb = null;

// const handler = async (req, res) => {
//   try {
//     // Connect DB once per cold start
//     if (!cachedDb) {
//       cachedDb = await connectDb();
//       console.log("MongoDB connected (serverless cache)");
//     }

//     // Pass request to Express app
//     return app(req, res);
//   } catch (err) {
//     console.error("MongoDB connection failed:", err);
//     res.status(500).json({ success: false, message: "DB connection failed" });
//   }
// };

// // ✅ Vercel requires default export
// export default serverless(handler);

 