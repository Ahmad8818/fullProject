import { Router} from "express";
import upload from "../MiddleWare/multer.js";
import auth from "../MiddleWare/auth.js";
import { createHomeBanner, deleteHomeBanner, getBannerById, getHomeBanner, removeImageFromCloudnairy, updateHomeBanner,  uploadHomeBannerImages } from "../Controllers/bannerController.js";
const homeBannerRouter =Router()
homeBannerRouter.post('/createBanner',auth, createHomeBanner )
homeBannerRouter.post('/uploadBannerImages',auth,upload.array('images'),uploadHomeBannerImages)
homeBannerRouter.get('/', getHomeBanner  )
homeBannerRouter.get('/:id', getBannerById )//category Count By id 
homeBannerRouter.delete('/deleteImage',auth,removeImageFromCloudnairy)
homeBannerRouter.delete('/:id',auth,deleteHomeBanner)
homeBannerRouter.put('/:id',auth,updateHomeBanner)

export default homeBannerRouter
