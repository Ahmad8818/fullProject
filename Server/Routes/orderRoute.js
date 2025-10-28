import { Router} from "express";
import upload from "../MiddleWare/multer.js";
import auth from "../MiddleWare/auth.js";
import { createOrder, getOrderDetail, totalSaleController, totalUserController, updateOrderDetail } from "../Controllers/orderController.js";
const orderRouter =Router()
orderRouter.post('/create',auth, createOrder )
orderRouter.get('/orderList',auth, getOrderDetail )
orderRouter.get('/sales',auth, totalSaleController )
orderRouter.get('/users',auth, totalUserController )

orderRouter.put('/updateOrderStatus/:id',auth, updateOrderDetail )



export default orderRouter