import { Router} from "express";
import upload from "../MiddleWare/multer.js";
import auth from "../MiddleWare/auth.js";
import { addToCartItemController, deleteCartItemQtyController, emptyCartController, getCartItemController, updateCartItemQtyController } from "../Controllers/cartController.js";
const cartRouter =Router()
cartRouter.post('/add',auth, addToCartItemController )
cartRouter.get('/get',auth, getCartItemController )
cartRouter.put('/update',auth, updateCartItemQtyController )
cartRouter.delete('/delete/:id',auth, deleteCartItemQtyController )
cartRouter.delete('/emptyCart/:id',auth, emptyCartController )


export default cartRouter




 