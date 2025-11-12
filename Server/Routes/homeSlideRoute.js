import { Router} from "express";
import upload from "../MiddleWare/multer.js";
import auth from "../MiddleWare/auth.js";
import { createHomeSlide, deleteHomeSlide, getHomeSlide, getSlideById, removeImageFromCloudnairy, updateHomeSlide, uploadHomeSlideImages } from "../Controllers/homeSliderController.js";
const homeSlideRouter =Router()
homeSlideRouter.post('/createSlider',auth, createHomeSlide )
homeSlideRouter.post('/uploadSliderImages',auth, upload.array('images', 3),uploadHomeSlideImages)
homeSlideRouter.get('/', getHomeSlide  )
homeSlideRouter.get('/:id', getSlideById )//category Count By id 
homeSlideRouter.delete('/deleteImage',auth,removeImageFromCloudnairy)
homeSlideRouter.delete('/:id',auth,deleteHomeSlide)
homeSlideRouter.put('/:id',auth,updateHomeSlide)





export default homeSlideRouter
