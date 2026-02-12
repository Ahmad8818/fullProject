import { Router} from "express";
import upload from "../MiddleWare/multer.js";
import auth from "../MiddleWare/auth.js";
import { adminOrderList, createOrder,  getMyOrder,  getMyUserOrder,  getOrderDetail,  stripePayment, stripeWebhook, totalSaleController, totalUserController, updateOrderDetail } from "../Controllers/orderController.js";
const orderRouter =Router()
orderRouter.post('/create',auth, createOrder )
orderRouter.get('/orderList',auth, getOrderDetail )
orderRouter.get('/myOrder',auth, getMyOrder )
orderRouter.get('/userOrder',auth, getMyUserOrder )


orderRouter.get('/adminOrders',auth, adminOrderList ) //note:test api route
orderRouter.get('/sales',auth, totalSaleController )
orderRouter.get('/users',auth, totalUserController )
orderRouter.post('/stripe',auth, stripePayment )
orderRouter.post('/stripeWebHook',auth, stripeWebhook )




orderRouter.put('/updateOrderStatus/:id',auth, updateOrderDetail )



export default orderRouter