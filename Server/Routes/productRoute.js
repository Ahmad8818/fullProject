import { Router} from "express";
import upload from "../MiddleWare/multer.js";
import auth from "../MiddleWare/auth.js";
import { createProduct,
    createProductRam,
    createProductWeight,
    deleteAllProduct,
    deleteAllProductRam,
    deleteAllProductWeight,
    deleteProduct,
    deleteProductRam,
    deleteProductWeight,
    getAllFeaturedProduct,
    getAllProduct,
    getAllProductByCatId,
    getAllProductByCatName,
    getAllProductByPrice, 
    getAllProductByRating,
    getAllProductBySubCatId, 
    getAllProductBySubCatName, 
    getAllProductByThirdLevelCatId, 
    getAllProductByThirdLevelCatName,
    getAllProductRam,
    getAllProductWeight,
    getProductRam,
    getProductsCount, getProductWeight, getSingleProduct,
    removeImageFromCloudnairy,
    updateProduct,
    updateProductRam,
    updateProductWeight,
    uploadBannerImages,
    uploadProductImages 
    } from "../Controllers/productController.js";
const productRouter = Router()
productRouter.post('/uploadImages',auth, upload.array('images'), uploadProductImages )
productRouter.post('/uploadBannerImages',auth, upload.array('bannerImages'), uploadBannerImages )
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

//Product Ram 
productRouter.post('/createProRam',auth,createProductRam)
productRouter.put('/updateProRam/:id',auth,updateProductRam)
productRouter.get('/getAllProRam/get',getAllProductRam)
productRouter.get('/getProRam/:id',getProductRam)
productRouter.delete('/deleteProRam/:id',auth,deleteProductRam)
productRouter.delete('/deleteAllProRam/:id',auth,deleteAllProductRam)
//productWeight
productRouter.post('/createProWeight',auth,createProductWeight)
productRouter.put('/updateProWeight/:id',auth,updateProductWeight)
productRouter.get('/getAllProWeight/get',getAllProductWeight)
productRouter.get('/getProWeight/:id',getProductWeight)
productRouter.delete('/deleteProWeight/:id',auth,deleteProductWeight)
productRouter.delete('/deleteAllProWeight/:id',auth,deleteAllProductWeight)


export default productRouter;