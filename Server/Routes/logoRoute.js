import { Router} from "express";
import upload from "../MiddleWare/multer.js";
import auth from "../MiddleWare/auth.js";
import { createlogo, deleteLogo,   getAllLogo,   getSingleLogo, removeImageFromCloudnairy, updateLogo, uploadlogoImages } from "../Controllers/logoController.js";
const logoRouter =Router()
logoRouter.post('/createLogo',auth, createlogo )
logoRouter.post('/uploadLogoImages',auth,upload.array('images'),uploadlogoImages)
logoRouter.get('/',auth, getAllLogo )
logoRouter.get('/:id',auth, getSingleLogo )
logoRouter.delete('/deleteImage',auth,removeImageFromCloudnairy)
logoRouter.delete('/:id',auth,deleteLogo)
logoRouter.put('/:id',auth,updateLogo)

 

export default logoRouter