import { Router} from "express";
import upload from "../MiddleWare/multer.js";
import auth from "../MiddleWare/auth.js";
import { createOrder, getOrderDetail } from "../Controllers/orderController.js";
const orderRouter =Router()
orderRouter.post('/create',auth, createOrder )
orderRouter.get('/orderList',auth, getOrderDetail )


export default orderRouter