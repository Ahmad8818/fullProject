import { Router} from "express";
import upload from "../MiddleWare/multer.js";
import auth from "../MiddleWare/auth.js";
import { createHomeBannerV1, deleteHomeBannerV1, getBannerByIdV1, getHomeBannerV1, updateHomeBannerV1, uploadHomeBannerV1Images, removeImageFromCloudnairy, deleteAllHomeBannerV1, getAllBannerBySubCatId, getAllBannerByCatId, getAllBannerByThirdLevelCatId } from "../Controllers/bannerV1Controller.js";
const homeBannerV1Router =Router()


// bannerRouteV1

homeBannerV1Router.post('/createBannerV1',auth, createHomeBannerV1 )
homeBannerV1Router.post('/uploadBannerImagesV1',auth,upload.array('images'),uploadHomeBannerV1Images)
homeBannerV1Router.get('/', getHomeBannerV1  )
homeBannerV1Router.get('/:id', getBannerByIdV1 )
homeBannerV1Router.delete('/deleteImageV1',auth,removeImageFromCloudnairy)
homeBannerV1Router.delete('/:id',auth,deleteHomeBannerV1)
homeBannerV1Router.delete('/deleteAllV1',auth,deleteAllHomeBannerV1)
homeBannerV1Router.get('/getAllBannerBYCatId/:id', getAllBannerByCatId)
homeBannerV1Router.get('/getAllBannerBySubCatId/:id', getAllBannerBySubCatId)
homeBannerV1Router.get('/getAllBannerByThirdLevelCatId/:id', getAllBannerByThirdLevelCatId)
homeBannerV1Router.put('/:id',auth,updateHomeBannerV1)




export default homeBannerV1Router
