import { Router} from "express";
import auth from "../MiddleWare/auth.js";
import { addAddress, deleteAddress, getAddress, selectAddress } from "../Controllers/addressController.js";
const addressRouter =Router()
addressRouter.post('/addAddress',auth, addAddress )
addressRouter.get('/get',auth, getAddress )
addressRouter.put('/selectAddress/:id',auth, selectAddress )
addressRouter.delete('/deleteAddress/:id',auth, deleteAddress )



export default addressRouter