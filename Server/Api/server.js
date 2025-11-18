// import serverless from 'serverless-http';
// import app from '../index.js';  // path to your Express app

// export const handler = serverless(app);



// import serverless from 'serverless-http';
// import app from '../index.js'; // adjust path if needed
// import connectDb from '../config/connectDb.js';

// // ---------- DATABASE CONNECTION ----------
// connectDb()
//   .then(() => console.log("MongoDB Connected"))
//   .catch((err) => console.error("MongoDB Connection Failed:", err.message));

// // ---------- SERVERLESS EXPORT ----------
// export const handler = serverless(app);


import serverless from "serverless-http";
import app from "../index.js";
import connectDb from "../config/connectDb.js";

const handler = async (req, res) => {
  try {
    await connectDb(); // Ensure DB is connected per request
    return app(req, res);
  } catch (err) {
    console.error("MongoDB connection failed:", err);
    res.status(500).json({ success: false, message: "DB connection failed" });
  }
};

export const server = serverless(handler);

