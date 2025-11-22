// import serverless from 'serverless-http';
// import app from '../index.js';  // path to your Express app

// // export const handler = serverless(app);
// export default serverless(app);

 import serverless from "serverless-http";
import app from "../index.js";

export const handler = serverless(app);