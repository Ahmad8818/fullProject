import express from "express";
import { generateProductAI } from "../Controllers/aiController.js";
// import authMiddleware from "../middleware/authMiddleware.js";
import auth from "../MiddleWare/auth.js";

const aiRouter = express.Router();

aiRouter.post("/product/generate",  generateProductAI);
// router.post("/product/rewrite", authMiddleware, rewriteProductAI);

export default aiRouter;
