// import serverless from 'serverless-http';
// import app from '../index.js';  // path to your Express app

// export const handler = serverless(app);


// import serverless from 'serverless-http';
// import app from '../index.js';  // index.js at root
// import connectDb from '../config/connectDb.js';

// let isConnected = false;

// async function connectOnce() {
//   if (!isConnected) {
//     await connectDb();
//     isConnected = true;
//     console.log('MongoDB Connected');
//   }
// }

// const server = async (req, res) => {
//   try {
//     await connectOnce();
//     return app(req, res);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: 'Internal Server Error' });
//   }
// };

// export const handler = serverless(server);


