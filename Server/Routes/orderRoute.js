import { Router} from "express";
import upload from "../MiddleWare/multer.js";
import auth from "../MiddleWare/auth.js";
import { createOrder, getOrderDetail, stripePayment, stripeWebhook, totalSaleController, totalUserController, updateOrderDetail } from "../Controllers/orderController.js";
const orderRouter =Router()
orderRouter.post('/create',auth, createOrder )
orderRouter.get('/orderList',auth, getOrderDetail )
orderRouter.get('/sales',auth, totalSaleController )
orderRouter.get('/users',auth, totalUserController )
orderRouter.post('/stripe',auth, stripePayment )
orderRouter.post('/stripeWebHook',auth, stripeWebhook )


orderRouter.put('/updateOrderStatus/:id',auth, updateOrderDetail )



export default orderRouter