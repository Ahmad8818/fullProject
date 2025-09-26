import { Router} from "express";
import upload from "../MiddleWare/multer.js";
import auth from "../MiddleWare/auth.js";
import { createProduct, deleteAllProduct, deleteProduct, getAllFeaturedProduct, getAllProduct, getAllProductByCatId, getAllProductByCatName, getAllProductByPrice, getAllProductByRating, getAllProductBySubCatId, getAllProductBySubCatName, getAllProductByThirdLevelCatId, getAllProductByThirdLevelCatName, getProductsCount, getSingleProduct, removeImageFromCloudnairy, updateProduct, uploadProductImages } from "../Controllers/productController.js";
const productRouter = Router()
productRouter.post('/uploadImages',auth, upload.array('images'), uploadProductImages )
productRouter.post('/createProduct', auth, createProduct)
productRouter.get('/getAllProduct', getAllProduct)
productRouter.get('/getAllProductBYCatId/:id', getAllProductByCatId)
productRouter.get('/getAllProByCatName', getAllProductByCatName)
productRouter.get('/getAllProductBySubCatId/:id', getAllProductBySubCatId)
productRouter.get('/getAllProBySubCatName', getAllProductBySubCatName)
productRouter.get('/getAllProductByThirdLevelCatId/:id', getAllProductByThirdLevelCatId)
productRouter.get('/getAllProByThirdLevelCatName', getAllProductByThirdLevelCatName)
productRouter.get('/getAllProByprice', getAllProductByPrice)
productRouter.get('/getAllProByRating', getAllProductByRating)
productRouter.get('/getProCount', getProductsCount)
productRouter.get('/getAllfeaturedPro', getAllFeaturedProduct)
productRouter.delete('/deleteImage',auth,removeImageFromCloudnairy)
productRouter.delete('/deleteAllProduct',deleteAllProduct)
productRouter.delete('/:id', deleteProduct)
productRouter.get('/:id', getSingleProduct)

productRouter.put('/updatePro/:id',auth,updateProduct)






export default productRouter;