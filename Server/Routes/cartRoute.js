// import { Router} from "express";
// import upload from "../MiddleWare/multer.js";
// import auth from "../MiddleWare/auth.js";
// import { addToCartItemController, deleteCartItemQtyController, emptyCartController, getCartItemController, updateCartItemQtyController } from "../Controllers/cartController.js";
// const cartRouter =Router()
// cartRouter.post('/add',auth, addToCartItemController )
// cartRouter.get('/get',auth, getCartItemController )
// cartRouter.put('/update',auth, updateCartItemQtyController )
// cartRouter.delete('/delete/:id',auth, deleteCartItemQtyController )
// cartRouter.delete('/emptyCart/:id',auth, emptyCartController )


// export default cartRouter




import { Router } from "express";
import auth from "../MiddleWare/auth.js";
import asyncHandler from "../Utils/asyncHandler.js";
import {
  addToCartItemController,
  deleteCartItemQtyController,
  emptyCartController,
  getCartItemController,
  updateCartItemQtyController,
} from "../Controllers/cartController.js";

const cartRouter = Router();

cartRouter.post(
  "/add",
  auth,
  asyncHandler(async (req, res) => {
    await addToCartItemController(req, res);
  })
);

cartRouter.get(
  "/get",
  auth,
  asyncHandler(async (req, res) => {
    await getCartItemController(req, res);
  })
);

cartRouter.put(
  "/update",
  auth,
  asyncHandler(async (req, res) => {
    await updateCartItemQtyController(req, res);
  })
);

cartRouter.delete(
  "/delete/:id",
  auth,
  asyncHandler(async (req, res) => {
    await deleteCartItemQtyController(req, res);
  })
);

cartRouter.delete(
  "/emptyCart/:id",
  auth,
  asyncHandler(async (req, res) => {
    await emptyCartController(req, res);
  })
);

export default cartRouter;
