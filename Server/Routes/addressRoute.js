// import { Router } from "express";
// import auth from "../MiddleWare/auth.js";
// import { addAddress, deleteAddress, getAddress, selectAddress, updateAddress } from "../Controllers/addressController.js";
// const addressRouter = Router()
// addressRouter.post('/addAddress',auth, addAddress )
// addressRouter.get('/get',auth, getAddress )
// addressRouter.put('/selectAddress/:id',auth, selectAddress )
// addressRouter.delete('/deleteAddress/:id',auth, deleteAddress )
// addressRouter.put('/update/:id', auth, updateAddress)


// export default addressRouter



import { Router } from "express";
import auth from "../MiddleWare/auth.js";
import asyncHandler from "../Utils/asyncHandler.js";
import {
  addAddress,
  deleteAddress,
  getAddress,
  selectAddress,
  updateAddress,
} from "../Controllers/addressController.js";

const addressRouter = Router();

addressRouter.post(
  "/addAddress",
  auth,
  asyncHandler(async (req, res) => {
    await addAddress(req, res);
  })
);

addressRouter.get(
  "/get",
  auth,
  asyncHandler(async (req, res) => {
    await getAddress(req, res);
  })
);

addressRouter.put(
  "/selectAddress/:id",
  auth,
  asyncHandler(async (req, res) => {
    await selectAddress(req, res);
  })
);

addressRouter.delete(
  "/deleteAddress/:id",
  auth,
  asyncHandler(async (req, res) => {
    await deleteAddress(req, res);
  })
);

addressRouter.put(
  "/update/:id",
  auth,
  asyncHandler(async (req, res) => {
    await updateAddress(req, res);
  })
);

export default addressRouter;
