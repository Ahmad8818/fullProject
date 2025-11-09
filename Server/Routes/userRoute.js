import { Router} from "express";
import {
  addReview,
  authWithGoogleController,
  deleteAllUser,
  deleteUser,
  ForgetResetPassword,
  fotgotPassword,
    getAllReview,
    getAllUser,
    getReview,
    loginUserController, 
    logoutController, 
    refreshToken, 
    registerUserController, 
    removeImageFromCloudnairy, 
    resetPassword, 
    updateUserDetails, 
    userAvatorController, 
    userDetails, 
    verifyEmailController,
    verifyForgotOtp
      } 
from '../Controllers/userController.js'
import auth from "../MiddleWare/auth.js";
import upload from "../MiddleWare/multer.js";

const userRouter = Router()
userRouter.post('/register',registerUserController)
userRouter.post('/verifyEmail',verifyEmailController)
userRouter.post('/login',loginUserController)
userRouter.post('/authWithGoogle',authWithGoogleController)
userRouter.get('/logout',auth,logoutController)
userRouter.put('/userAvatar',auth,upload.array('avatar'), userAvatorController)
userRouter.delete('/deleteImage',auth,removeImageFromCloudnairy)
userRouter.put('/:id',auth,updateUserDetails)
userRouter.post('/forgotPassword',fotgotPassword);
userRouter.post('/forgetResetPassword',ForgetResetPassword);
userRouter.post('/verifyForgotPasswordOtp',verifyForgotOtp);// ye api check karny ha is my error ha 
userRouter.post('/resetPassword',resetPassword);
userRouter.post('/refreshToken',refreshToken);
userRouter.get('/userDetails', auth,userDetails);
userRouter.post('/addReview', auth, addReview)
userRouter.get('/getReview',  getReview)
userRouter.get('/getAllReview',  getAllReview)
userRouter.get('/getAllUser',  getAllUser)
userRouter.delete('/deleteAllUsers', deleteAllUser);
userRouter.delete('/:id', deleteUser);










export default userRouter

