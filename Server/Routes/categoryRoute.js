import { Router} from "express";
import upload from "../MiddleWare/multer.js";
import auth from "../MiddleWare/auth.js";
import {   createCategory, deleteCategory, getCatById, getCategory, getCategoryCount, getSubCategoryCount, removeImageFromCloudnairy, updateCategory, uploadCategoryImages,  } from "../Controllers/categoryController.js";
const categoryRouter =Router()
categoryRouter.post('/createCategory',auth, createCategory )
categoryRouter.post('/uploadCategoryImages',auth, upload.array('images'),uploadCategoryImages)
categoryRouter.get('/', getCategory  )
categoryRouter.get('/getCount', getCategoryCount  )
categoryRouter.get('/getSubCategoryCount', getSubCategoryCount  )
categoryRouter.get('/:id', getCatById )//category Count By id 
categoryRouter.delete('/deleteImage',auth,removeImageFromCloudnairy)
categoryRouter.delete('/:id',auth,deleteCategory)
categoryRouter.put('/:id',auth,updateCategory)





export default categoryRouter
