// import serverless from 'serverless-http';
// import app from '../index.js';  // path to your Express app

// export const handler = serverless(app);



import serverless from 'serverless-http';
import app from '../index.js'; // adjust path if needed
import connectDb from '../config/connectDb.js';

// Cache MongoDB connection for serverless
let isConnected = false;

async function connectOnce() {
  if (!isConnected) {
    await connectDb();
    isConnected = true;
    console.log('MongoDB Connected');
  }
}

// Wrap app in serverless handler
const server = async (req, res) => {
  try {
    await connectOnce(); // ensure DB is connected
    return app(req, res);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const handler = serverless(server);
