// import { Router} from "express";
// import upload from "../MiddleWare/multer.js";
// import auth from "../MiddleWare/auth.js";
// import { createProduct,
//     createProductRam,
//     createProductWeight,
//     deleteAllProduct,
//     deleteAllProductRam,
//     deleteAllProductWeight,
//     deleteProduct,
//     deleteProductRam,
//     deleteProductWeight,
//     filterProduct,
//     getAllFeaturedProduct,
//     getAllProduct,
//     getAllProductByCatId,
//     getAllProductByCatName,
//     getAllProductByPrice, 
//     getAllProductByRating,
//     getAllProductBySubCatId, 
//     getAllProductBySubCatName, 
//     getAllProductByThirdLevelCatId, 
//     getAllProductByThirdLevelCatName,
//     getAllProductRam,
//     getAllProductWeight,
//     getProductRam,
//     getProductsCount, getProductWeight, getSingleProduct,
//     removeImageFromCloudnairy,
//     sortBy,
//     updateProduct,
//     updateProductRam,
//     updateProductWeight,
//     uploadBannerImages,
//     uploadProductImages 
//     } from "../Controllers/productController.js";
// const productRouter = Router()
// productRouter.post('/uploadImages',auth, upload.array('images'), uploadProductImages )
// productRouter.post('/uploadBannerImages',auth, upload.array('bannerImages'), uploadBannerImages )
// productRouter.post('/createProduct', auth, createProduct)
// productRouter.get('/getAllProduct', getAllProduct)
// productRouter.get('/getAllProductBYCatId/:id', getAllProductByCatId)
// productRouter.get('/getAllProByCatName', getAllProductByCatName)
// productRouter.get('/getAllProductBySubCatId/:id', getAllProductBySubCatId)
// productRouter.get('/getAllProBySubCatName', getAllProductBySubCatName)
// productRouter.get('/getAllProductByThirdLevelCatId/:id', getAllProductByThirdLevelCatId)
// productRouter.get('/getAllProByThirdLevelCatName', getAllProductByThirdLevelCatName)
// productRouter.get('/getAllProByprice', getAllProductByPrice)
// productRouter.get('/getAllProByRating', getAllProductByRating)
// productRouter.get('/getProCount', getProductsCount)
// productRouter.get('/getAllfeaturedPro', getAllFeaturedProduct)
// productRouter.delete('/deleteImage',auth,removeImageFromCloudnairy)
// productRouter.delete('/deleteAllProduct',deleteAllProduct)
// productRouter.delete('/:id', deleteProduct)
// productRouter.get('/:id', getSingleProduct)
// productRouter.post('/filter',filterProduct)
// productRouter.post('/sortBy',sortBy)
// productRouter.put('/updatePro/:id',auth,updateProduct)

// //Product Ram 
// productRouter.post('/createProRam',auth,createProductRam)
// productRouter.put('/updateProRam/:id',auth,updateProductRam)
// productRouter.get('/getAllProRam/get',getAllProductRam)
// productRouter.get('/getProRam/:id',getProductRam)
// productRouter.delete('/deleteProRam/:id',auth,deleteProductRam)
// productRouter.delete('/deleteAllProRam/:id',auth,deleteAllProductRam)
// //productWeight
// productRouter.post('/createProWeight',auth,createProductWeight)
// productRouter.put('/updateProWeight/:id',auth,updateProductWeight)
// productRouter.get('/getAllProWeight/get',getAllProductWeight)
// productRouter.get('/getProWeight/:id',getProductWeight)
// productRouter.delete('/deleteProWeight/:id',auth,deleteProductWeight)
// productRouter.delete('/deleteAllProWeight/:id',auth,deleteAllProductWeight)


// export default productRouter;


import { Router } from "express";
import upload from "../MiddleWare/multer.js";
import auth from "../MiddleWare/auth.js";
import {
  createProduct,
  createProductRam,
  createProductWeight,
  deleteAllProduct,
  deleteAllProductRam,
  deleteAllProductWeight,
  deleteProduct,
  deleteProductRam,
  deleteProductWeight,
  filterProduct,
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
  getProductsCount,
  getProductWeight,
  getSingleProduct,
  proSearchController,
  removeImageFromCloudnairy,
  sortBy,
  updateProduct,
  updateProductRam,
  updateProductWeight,
  uploadBannerImages,
  uploadProductImages
} from "../Controllers/productController.js";
import { getHomeData } from "../Controllers/homeDataController.js";

const productRouter = Router();

//   Upload routes
productRouter.post('/uploadImages', auth, upload.array('images'), uploadProductImages);
productRouter.post('/uploadBannerImages', auth, upload.array('bannerImages'), uploadBannerImages);

//   Create product
productRouter.post('/createProduct', auth, createProduct);

//   Get products
productRouter.get('/getAllProduct', getAllProduct);
productRouter.get('/getAllProductBYCatId/:id', getAllProductByCatId);
productRouter.get('/getAllProByCatName', getAllProductByCatName);
productRouter.get('/getAllProductBySubCatId/:id', getAllProductBySubCatId);
productRouter.get('/getAllProBySubCatName', getAllProductBySubCatName);
productRouter.get('/getAllProductByThirdLevelCatId/:id', getAllProductByThirdLevelCatId);
productRouter.get('/getAllProByThirdLevelCatName', getAllProductByThirdLevelCatName);
productRouter.get('/getAllProByprice', getAllProductByPrice);
productRouter.get('/getAllProByRating', getAllProductByRating);
productRouter.get('/getProCount', getProductsCount);
productRouter.get('/getAllfeaturedPro', getAllFeaturedProduct);
productRouter.get('/homeData', getHomeData);
productRouter.post('/search', proSearchController)
//   Filters / Sorting
productRouter.post('/filter', filterProduct);
productRouter.post('/sortBy', sortBy);

//   Product RAM
productRouter.post('/createProRam', auth, createProductRam);
productRouter.put('/updateProRam/:id', auth, updateProductRam);
productRouter.get('/getAllProRam/get', getAllProductRam);
productRouter.get('/getProRam/:id', getProductRam);
productRouter.delete('/deleteProRam/:id', auth, deleteProductRam);
productRouter.delete('/deleteAllProRam/:id', auth, deleteAllProductRam);

//   Product Weight
productRouter.post('/createProWeight', auth, createProductWeight);
productRouter.put('/updateProWeight/:id', auth, updateProductWeight);
productRouter.get('/getAllProWeight/get', getAllProductWeight);
productRouter.get('/getProWeight/:id', getProductWeight);
productRouter.delete('/deleteProWeight/:id', auth, deleteProductWeight);
productRouter.delete('/deleteAllProWeight/:id', auth, deleteAllProductWeight);

//   Miscellaneous
productRouter.delete('/deleteImage', auth, removeImageFromCloudnairy);
productRouter.delete('/deleteAllProduct', deleteAllProduct);

//   Update Product
productRouter.put('/updatePro/:id', auth, updateProduct);

//   Keep these two **at the very bottom**
productRouter.delete('/:id', deleteProduct);
productRouter.get('/:id', getSingleProduct);

export default productRouter;
