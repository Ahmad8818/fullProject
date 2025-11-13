import productModel from "../Models/productModel.js";
import productRamModel from "../Models/productRamModel.js";
import { v2 as cloudinary } from 'cloudinary';
import { error } from "console";
import streamifier from "streamifier";
import fs from 'fs'
import productWeightModel from "../Models/productWeightModel .js";
cloudinary.config({
  cloud_name: process.env.CLOUDNAIRY_CONFIG_CLOUD_NAME,
  api_key :process.env.CLOUDNAIRY_CONFIG_API_KEY,
  api_secret :process.env.CLOUDNAIRY_CONFIG_API_SECRET,
  secure:true

})
var imagesArr = [];

// export const uploadProductImages = async (req,res)=>{

// try {
// //uploadimages
// imagesArr = [];
// const image = req.files;
// if (!image){
//   return res.status(401).json({
//     error:true,
//     message :"image is not find"
//   })
// }
// const options ={

// use_filename:true,
// unique_filename:false,
// overwrite:false,

// };

// // for(let i=0 ; i<image?.length; i++){

// // const img = await cloudinary.uploader.upload(

// // image[i].path,
// // options,
// // function(err,result){
// // imagesArr.push(result.secure_url);
// // fs.unlinkSync(`uploads/${image[i].filename}`); //req.files[i].filename
// // }
// // )};
// const uploadPromises = image.map(async (img) => {
//       const result = await cloudinary.uploader.upload(img.path, options);
//       fs.unlinkSync(`uploads/${img.filename}`); // delete local file
//       return result.secure_url;
//     });

//   const uploadedImages =  await Promise.all(uploadPromises);

// return res.status(200).json({
// images:uploadedImages,

// // images:imagesArr,
// message : "images upload successfully",

// });

// } catch (error) {
// console.error('image not upload :', error);
// return res.status(500).json({
// message: error.message || 'An unexpected error occurred during upload category images  Verification.',
// error: true,
// success: false,
// });
// }
// }

var bannerImages = [];
// export const uploadBannerImages = async (req,res)=>{

// try {
// //uploadimages
// bannerImages = [];
// const image = req.files;
// if (!image){
//   return res.status(401).json({
//     error:true,
//     message :"image is not find"
//   })
// }
// const options ={

// use_filename:true,
// unique_filename:false,
// overwrite:false,

// };

// const uploadPromises = image.map(async (img) => {
//       const result = await cloudinary.uploader.upload(img.path, options);
//       fs.unlinkSync(`uploads/${img.filename}`); // delete local file
//       return result.secure_url;
//     });

//   const uploadedImages =  await Promise.all(uploadPromises);

// return res.status(200).json({
// bannerImages:uploadedImages,

// // images:imagesArr,
// message : "images upload successfully",

// });

// } catch (error) {
// console.error('image not upload :', error);
// return res.status(500).json({
// message: error.message || 'An unexpected error occurred during upload category images  Verification.',
// error: true,
// success: false,
// });
// }
// }
//create product
// export const createProduct = async (req,res) => {
//     try {
//        const {name,description, images, brand, price,
//          oldPrice, catName, catId, subCatId, subCat,
//          thirdSubCat, thirdSubCatId, countInStock, rating 
//          ,isFeatured, discount, proCatRam, size, isFeaturedBanner, productWeight ,
//          category, bannerImages, bannerTitle
//           } = req.body
//        const product = new productModel({
//         name,
//         description,
//         images:images,
//         isFeaturedBanner,
//         brand,
//         price,
//         oldPrice,
//         category,
//         catName, 
//         catId,
//         subCatId,
//         subCat,
//         thirdSubCat,
//         thirdSubCatId,
//         countInStock,
//         rating ,
//         isFeatured, 
//         discount,
//         proCatRam,
//         size,
//         productWeight,
//         bannerImages,
//         bannerTitle
//        })
//         await product.save();
//        if(!product){
//        return res.status(400).json({
//             message:"product is not found",
//             error:true
//         })
//        }
//        imagesArr= [];
//       res.status(200).json({
//         message:"product Successfully created",
//         error:false,
//         product:product
//     })

//     } catch (error) {
//         console.error("Error cteate Product:", error);
//     res.status(500).json({
//       message: "An internal server error occurred while create the Product.",
//       error: error.message,
//     });
//     }
// }


// export const createProduct = async (req, res) => {
//   try {
//     const {
//       name,
//       description,
//       images,
//       brand,
//       price,
//       oldPrice,
//       catName,
//       catId,
//       subCatId,
//       subCat,
//       thirdSubCat,
//       thirdSubCatId,
//       countInStock,
//       rating,
//       isFeatured,
//       discount, // optional if manually entered
//       proCatRam,
//       size,
//       isFeaturedBanner,
//       productWeight,
//       category,
//       bannerImages,
//       bannerTitle
//     } = req.body;

     
//     let finalDiscount = discount;
//     if (oldPrice && price && oldPrice > 0) {
//       const calculated = ((oldPrice - price) / oldPrice) * 100;
//       finalDiscount = Math.round(calculated);  
//     }

//     const product = new productModel({
//       name,
//       description,
//       images,
//       brand,
//       price,
//       oldPrice,
//       category,
//       catName,
//       catId,
//       subCatId,
//       subCat,
//       thirdSubCat,
//       thirdSubCatId,
//       countInStock,
//       rating,
//       isFeatured,
//       discount: finalDiscount || 0,  
//       proCatRam,
//       size,
//       isFeaturedBanner,
//       productWeight,
//       bannerImages,
//       bannerTitle
//     });

//     await product.save();

//     if (!product) {
//       return res.status(400).json({
//         message: "Product could not be created.",
//         error: true
//       });
//     }

//     res.status(200).json({
//       message: "  Product created successfully",
//       error: false,
//       product
//     });
//   } catch (error) {
//     console.error("Error creating product:", error);
//     res.status(500).json({
//       message: "An internal server error occurred while creating the product.",
//       error: error.message
//     });
//   }
// };

//get all product
export const getAllProduct = async (req,res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const perPage = parseInt(req.query.perPage) ;
    const totalPosts = await productModel.countDocuments() ;
    const totalPages = Math.ceil(totalPosts / perPage ) ;
if(page> totalPages){
  return res.status(400).json({
    message:"page not foud ",
    success:false
  })
}

     const products = await productModel.find().populate("category")
     .skip((page - 1)*perPage)
     .limit(perPage)
     .exec();
if (!products){
  return res.status(400).json({
    message:"product not find ",
    success:false,
  })
}
 return res.status(200).json({
    message:"product successfully find  ",
    success:true,
    products: products,
    page:page,
    totalPages:totalPages
  })
  } catch (error) {
     console.error("Error get all Product:", error);
    res.status(500).json({
      message: "An internal server error occurred while get all Product.",
      error: error.message,
    });
  }
}
//get all product by Category Id
export const getAllProductByCatId = async (req,res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const perPage = parseInt(req.query.perPage) || 1000 ;
    const totalPosts = await productModel.countDocuments() ;
    const totalPages = Math.ceil(totalPosts / perPage ) ;
if(page> totalPages){
  return res.status(400).json({
    message:"page not foud ",
    success:false
  })
}

     const products = await productModel.find({catId: req.params.id}).populate("category")
     .skip((page - 1)*perPage)
     .limit(perPage)
     .exec();
if (!products){
  return res.status(400).json({
    message:"product not find ",
    success:false,
  })
}
 return res.status(200).json({
    message:"product successfully find  ",
    success:true,
    products: products,
    page:page,
    totalPages:totalPages
  })
  } catch (error) {
     console.error("Error get all Product:", error);
    res.status(500).json({
      message: "An internal server error occurred while get all Product.",
      error: error.message,
    });
  }
}
//get all product by Category Name
export const getAllProductByCatName = async (req,res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const perPage = parseInt(req.query.perPage) || 1000 ;
    const totalPosts = await productModel.countDocuments() ;
    const totalPages = Math.ceil(totalPosts / perPage ) ;
if(page> totalPages){
  return res.status(400).json({
    message:"page not foud ",
    success:false
  })
}

     const products = await productModel
  .find({
    catName: { $regex: new RegExp(req.query.catName, "i") } //new methot ap jo by search karo "jacket","JaCkeT" they can find the data 
  })
    //  .find({catName: req.query.catName}).populate("category") // 
     .skip((page - 1)*perPage)
     .limit(perPage)
     .exec();
if (!products){
  return res.status(400).json({
    message:"product not find ",
    success:false,
  })
}
 return res.status(200).json({
    message:"product successfully find  ",
    success:true,
    products: products,
    page:page,
    totalPages:totalPages
  })
  } catch (error) {
     console.error("Error get all Product:", error);
    res.status(500).json({
      message: "An internal server error occurred while get all Product.",
      error: error.message,
    });
  }
}
//get all product by SubCategory Id
export const getAllProductBySubCatId = async (req,res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const perPage = parseInt(req.query.perPage) || 1000 ;
    const totalPosts = await productModel.countDocuments() ;
    const totalPages = Math.ceil(totalPosts / perPage ) ;
if(page> totalPages){
  return res.status(400).json({
    message:"page not foud ",
    success:false
  })
}

     const products = await productModel.find({subCatId: req.params.id}).populate("category")
     .skip((page - 1)*perPage)
     .limit(perPage)
     .exec();
if (!products){
  return res.status(400).json({
    message:"product not find ",
    success:false,
  })
}
 return res.status(200).json({
    message:"product successfully find  ",
    success:true,
    products: products,
    page:page,
    totalPages:totalPages
  })
  } catch (error) {
     console.error("Error get all Product:", error);
    res.status(500).json({
      message: "An internal server error occurred while get all Product.",
      error: error.message,
    });
  }
}
//get all product by SubCategory Name
export const getAllProductBySubCatName = async (req,res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const perPage = parseInt(req.query.perPage) || 1000 ;
    const totalPosts = await productModel.countDocuments() ;
    const totalPages = Math.ceil(totalPosts / perPage ) ;
if(page> totalPages){
  return res.status(400).json({
    message:"page not foud ",
    success:false
  })
}
     const products = await productModel
     .find({
    subCat: { $regex: new RegExp(req.query.subCat, "i") } //new methot ap jo by search karo "jacket","JaCkeT" they can find the data 
  })
    //  .find({subCat: req.query.subCat}).populate("category")
     .skip((page - 1)*perPage)
     .limit(perPage)
     .exec();
if (!products ){
  return res.status(400).json({
    message:"product not find ",
    success:false,
  })
}
 return res.status(200).json({
    message:"product successfully find  ",
    success:true,
    products: products,
    page:page,
    totalPages:totalPages
  })
  } catch (error) {
     console.error("Error get all Product:", error);
    res.status(500).json({
      message: "An internal server error occurred while get all Product.",
      error: error.message,
    });
  }
}
//get all product by SubCategory Id
export const getAllProductByThirdLevelCatId = async (req,res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const perPage = parseInt(req.query.perPage) || 1000 ;
    const totalPosts = await productModel.countDocuments() ;
    const totalPages = Math.ceil(totalPosts / perPage ) ;
if(page> totalPages){
  return res.status(400).json({
    message:"page not foud ",
    success:false
  })
}

     const products = await productModel.find({thirdSubCatId: req.params.id}).populate("category")
     .skip((page - 1)*perPage)
     .limit(perPage)
     .exec();
if (!products){
  return res.status(400).json({
    message:"product not find ",
    success:false,
  })
}
 return res.status(200).json({
    message:"product successfully find  ",
    success:true,
    products: products,
    page:page,
    totalPages:totalPages
  })
  } catch (error) {
     console.error("Error get all Product:", error);
    res.status(500).json({
      message: "An internal server error occurred while get all Product.",
      error: error.message,
    });
  }
}
//get all product by SubCategory Name
export const getAllProductByThirdLevelCatName = async (req,res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const perPage = parseInt(req.query.perPage) || 1000 ;
    const totalPosts = await productModel.countDocuments() ;
    const totalPages = Math.ceil(totalPosts / perPage ) ;
if(page> totalPages){
  return res.status(400).json({
    message:"page not foud ",
    success:false
  })
}

     const products = await productModel
  .find({
    thirdSubCat: { $regex: new RegExp(req.query.thirdSubCat, "i") } //new methot ap jo by search karo "jacket","JaCkeT" they can find the data 
  })
    //  .find({thirdSubCat: req.query.thirdSubCat}).populate("category")
     .skip((page - 1)*perPage)
     .limit(perPage)
     .exec();
if (!products ){
  return res.status(400).json({
    message:"product not find ",
    success:false,
  })
}
 return res.status(200).json({
    message:"product successfully find  ",
    success:true,
    products: products,
    page:page,
    totalPages:totalPages
  })
  } catch (error) {
     console.error("Error get all Product:", error);
    res.status(500).json({
      message: "An internal server error occurred while get all Product.",
      error: error.message,
    });
  }
}
//get All product by price
export const getAllProductByPrice = async (req,res) => {
  try {
let productList = [];
if(req.query.catId !== "" && req.query.catId !== undefined){
  const productListArr = await productModel.find({
    catId:req.query.catId
  }).populate("category")
productList = productListArr

}
if(req.query.subCatId !== "" && req.query.subCatId !== undefined){
  const productListArr = await productModel.find({
    subCatId:req.query.subCatId
  }).populate("category")
productList = productListArr

}
if(req.query.thirdSubCatId !== "" && req.query.thirdSubCatId !== undefined){
  const productListArr = await productModel.find({
    thirdSubCatId:req.query.thirdSubCatId
  }).populate("category")
productList = productListArr

}
const filteredPro = productList.filter((product)=>{
  if(req.query.minPrice && product.price < parseInt(+req.query.minPrice)){
    return false
    
  }
    if(req.query.maxPrice && product.price > parseInt(+req.query.maxPrice)){
    return false
  }
  return true
  })
  return res.status(200).json({
    message:"price filtered",
    productFiltered:filteredPro,
    totalPages:0,
    page:0
  })
  } catch (error) {
     console.error("Error get all Product:", error);
    res.status(500).json({
      message: "An internal server error occurred while get all Product.",
      error: error.message,
    });
  }
}
//get All product by rating
export const getAllProductByRating = async (req,res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const perPage = parseInt(req.query.perPage) || 1000 ;
    const totalPosts = await productModel.countDocuments() ;
    const totalPages = Math.ceil(totalPosts / perPage ) ;
if(page> totalPages){
  return res.status(400).json({
    message:"page not foud ",
    success:false
  })
}
let products = [];
if(req.query.catId !==undefined){
 products = await productModel
     .find({
      rating: req.query.rating,
      catId: req.body.catId,

     }).populate("category")
     .skip((page - 1)*perPage)
     .limit(perPage)
     .exec();
}
if(req.query.subCatId !==undefined){
 products = await productModel
     .find({
      rating: req.query.rating,
      subCatId: req.body.subCatId,
     

     }).populate("category")
     .skip((page - 1)*perPage)
     .limit(perPage)
     .exec();
}
if(req.query.thirdSubCatId !==undefined){
 products = await productModel
     .find({
      rating: req.query.rating,
      thirdSubCatId: req.body.thirdSubCatId,
     

     }).populate("category")
     .skip((page - 1)*perPage)
     .limit(perPage)
     .exec();
}
  
if (!products || products.length === 0){
  return res.status(400).json({
    message:"rating not find ",
    success:false,
  })
}
 return res.status(200).json({
    message:"product successfully find  ",
    success:true,
    products: products,
    page:page,
    totalPages:totalPages
  })
  } catch (error) {
     console.error("Error in to find rating:", error);
    res.status(500).json({
      message: "An internal server error occurred while get rating.",
      error: error.message,
    });
  }
}
//get Count all product
export const getProductsCount = async (req,res) => {
  try {
    const productCount = await productModel.countDocuments();
 if(!productCount){
  return res.status(400).json({
    message:"product count not found ",
    success:false,
  })
 }
  return res.status(200).json({
    message:"product count  found Successfully ",
    success:true,
    error:false,
    productCount:productCount
  })
  } catch (error) {
     console.error("Error in Product count :", error);
    res.status(500).json({
      message: "An internal server error occurred while get count Product.",
      error: error.message,
    });
  }
}
//get all featured product 
export const getAllFeaturedProduct = async (req,res) => {
  try {

    const products = await productModel.find({
    isFeatured: true
  }).populate("category");
    
if (!products ){
  return res.status(400).json({
    message:"Featured not find ",
    success:false,
  })
}
 return res.status(200).json({
    message:"product Featured  ",
    success:true,
    products: products,
  })
  } catch (error) {
     console.error("Error get in featured section:", error);
    res.status(500).json({
      message: "An internal server error occurred while get all featured.",
      error: error.message,
    });
  }
}
//delete product
// export const deleteProduct = async (req,res) => {
//   try {
// const products = await productModel.findById(req.params.id).populate("category")
// const images = products.images  

// if (!products ){
//   return res.status(400).json({
//     message:"product not find to delete ",
//     success:false,
//   })
// }
// let img="";
// for (img of images){
//   const imgUrl = img;
//   const urlArr = imgUrl.split("/");
//   const image = urlArr[urlArr.length - 1];
//   const imageName = image.split(".")[0];
//   if(imageName){
//     cloudinary.uploader.destroy(imageName, (err, result)=>{

//     })
//   }
// }
// const deleteProduct = await productModel.findByIdAndDelete(req.params.id);
// if(!deleteProduct){
//   return res.status(404).json({
//     message:"product not deleted",
//     error:true,

//   })
// }
// return res.status(200).json({
//     message:"product  deleted",
//     error:false,
//     success:true

//   })
// } catch (error) {
//      console.error("Error get in delete Product:", error);
//     res.status(500).json({
//       message: "An internal server error occurred while delete Product.",
//       error: error.message,
//     });
//   }
// }
//multiple Delete
// export const deleteAllProduct = async (req,res) => {
 
// const {ids} = req.body
// if(!ids || !Array.isArray(ids)){
//   return res.status(400).json({
//     error:true,
//     success:false,
//     message:"delete All ProductS ids not found"
//   })
  
// }
// for(let i = 0; i < ids?.length ; i++ ){
//   const product =  await productModel.findById(ids[i])
//   const images = product.images;
// let img = "" ;
// for (img of images){
//   const imgUrl = img;
//   const urlArr = imgUrl.split("/");
//   const image = urlArr[urlArr.length - 1];
//   const imageName = image.split(".")[0];
//   if(imageName){
//     cloudinary.uploader.destroy(imageName, (err, result)=>{

//     })
//   }
// }
// }
//  try {
// await productModel.deleteMany({ _id: {$in : ids}})
// return res.status(200).json({
//   message :"All Product Delete Successfully",
//   error:false,
//   success:true
// })

// } catch (error) {
//      console.error("Error get in delete Product:", error);
//     res.status(500).json({
//       message: "An internal server error occurred while delete All Product.",
//       error: error.message,
//     });
//   }
// }

// get Single Product
export const getSingleProduct = async (req,res) => {
try {
const product = await productModel.findById(req.params.id).populate("category");
  if (!product ){
  return res.status(400).json({
    message:"singleProduct not found ",
    success:false,
  })
}
return res.status(200).json({
    message:"singleProduct  found ",
    success:true,
    product:product
  })
} catch (error) {
   console.error("Error get in single Product:", error);
    res.status(500).json({
      message: "An internal server error occurred while get in Single Product.",
      error: error.message,
    });
}
}
//remove image
// export const removeImageFromCloudnairy = async (req, res) => {
//   try {
//     const imageUrl = req.query.img;

//     // Check if imageUrl is provided
//     if (!imageUrl) {
//       return res.status(400).json({ message: "Image URL is missing." });
//     }

//     // Extract the image public ID from the URL
//     // The public ID is the last part of the URL before the file extension
//     const urlParts = imageUrl.split('/');
//     const publicIdWithExtension = urlParts[urlParts.length - 1];
//     const publicId = publicIdWithExtension.split('.')[0];
    
//     // Use the public ID to delete the image from Cloudinary
//     const response = await cloudinary.uploader.destroy(publicId);

//     if (response.result === 'ok') {
//       return res.status(200).json({
//         message: 'Image successfully deleted from Cloudinary.',
//         result: response,
//       });
//     } else {
//       return res.status(404).json({
//         message: 'Image not found on Cloudinary.',
//         result: response,
//       });
//     }

//   } catch (error) {
//     console.error('Error deleting image from Cloudinary:', error);
//     return res.status(500).json({
//       message: 'An internal server error occurred while deleting the image.',
//       error: error.message,
//     });
//   }
// };

//updateProduct
// export const updateProduct = async (req,res) => {
//   try {
//      const {name,description, images, brand, price,
//          oldPrice, catName, catId, subCatId, subCat,
//          thirdSubCat, thirdSubCatId, countInStock, rating 
//          ,isFeatured, isFeaturedBanner, discount, proCatRam, size, productWeight, bannerImages, bannerTitle 
//           } = req.body
//     const product = await productModel.findByIdAndUpdate(
//       req.params.id,
//       {
//        name: name,
//        description: description,
//         images:imagesArr.length>0 ? imagesArr[0]: images,
//         bannerImages: bannerImages,
//         bannerTitle:bannerTitle,
//         isFeaturedBanner:isFeaturedBanner,
//         brand: brand,
//         price: price,
//         oldPrice: oldPrice,
//         catName:catName, 
//         catId: catId,
//         subCatId:subCatId,
//         subCat,
//         thirdSubCat,
//         thirdSubCatId,
//         countInStock,
//         rating ,
//         isFeatured, 
//         discount,
//         proCatRam,
//         size,
//         productWeight 
//       },
//       {new: true}
//     )
//     if(!product){
//       return res.status(400).json({
//         message:"product update faied",
//         error:true
//       })
//     }
//      imagesArr = [];

//      return res.status(200).json({
//         message:"product updated",
//         error:false,
//         success:true,
//         product:product
//       })
//   } catch (error) {
//      console.error("Error get in update Product:", error);
//     res.status(500).json({
//       message: "An internal server error occurred while update Product.",
//       error: error.message,
//     });
//   }
// }
export const filterProduct = async (req,res) => {
   
       const { minPrice, maxPrice, 
        catId, subCatId, 
          thirdSubCatId,  rating , page, limit
          } = req.body
          const filter = {}
      
       if(catId?.length){
        filter.catId = {$in: catId}
         }
        if(subCatId?.length){
        filter.subCatId = {$in: subCatId}
         }
         if(thirdSubCatId?.length){
        filter.thirdSubCatId = {$in: thirdSubCatId}
         }
          if(minPrice || maxPrice){
        filter.price = {$gte: +minPrice || 0, $lte : +maxPrice || Infinity}
         }
         if(rating?.length){
        filter.rating = {$in: rating}
         }

 try {
   const product = await productModel.find(filter).populate("category").skip((page - 1)*limit).limit(parseInt(limit))
     const total = await productModel.countDocuments(filter)
   return res.status(200).json({
        message:"product Successfully created",
        error:false,
        success:true,
        product:product,
        total:total,
        page:parseInt(page),
        totalPages: Math.ceil(total/limit)
    })

    } catch (error) {
        console.error("Error cteate Product:", error);
    res.status(500).json({
      message: "An internal server error occurred while create the Product.",
      error: error.message,
    });
    }
}
const sortItems = (product, sortBy, order)=>{
return product.sort((a,b)=>{
  if(sortBy === 'name'){
 return order === 'asc' ? a.name.localeCompare(b.name) :
  b.name.localeCompare(a.name)
  }
  if (sortBy === 'price'){
  return  order === 'asc' ? a.price - b.price : b.price - a.price
}
return ;
})

}
export const sortBy = async (req,res) => {
  const {product, sortBy, order} = req.body;
  const sortedItem = sortItems([...product?.product],sortBy, order)
  return res.status(200).json({
    error:false,
    success:true,
    product:sortedItem,
    page:0,
    totalPages:0,
  })
}
//All Product Search Controller
// export const proSearchController = async (req,res) => {
//     try {
//       const { query, page, limit} = req.body;
//  if(!query){
//   return res.status(400).json(
//     {
//       message:"Query is required",
//       error:true,
//       success:false
//     })
//  }
// const items = await productModel.find({
//   $or:[
//     {name:{$regex: query, $options: "i"}},
//     {brand:{$regex: query, $options: "i"}},
//     {catName:{$regex: query, $options: "i"}},
//     {subCat:{$regex: query, $options: "i"}},
//     {thirdSubCat:{$regex: query, $options: "i"}},

//   ]
// })
// .populate("category").skip((page - 1)* limit).limit(parseInt(limit))
// const total = await items?.length
//       res.status(200).json({
//         message:"product Ram Successfully created",
//         error:false,
//         success:true,
//         product:items,
//         total:total,
//         page:parseInt(page),
//         totalPages: Math.ceil(total / limit)
//     })

//     } catch (error) {
//         console.error("Error cteate Product Ram:", error);
//     res.status(500).json({
//       message: "An internal server error occurred while create the Product.",
//       error: error.message,
//     });
//     }
// }
export const proSearchController = async (req, res) => {
  try {
    const { query, page = 1, limit = 10, id } = req.body;

    let items = [];

    // ✅ If searching by product ID (from dropdown click)
    if (id) {
      const product = await productModel
        .findById(id)
        .populate("category");
      if (!product) {
        return res.status(404).json({
          message: "Product not found",
          error: true,
          success: false,
        });
      }
      items = [product]; // return as array for consistent frontend
    } 
    // ✅ If searching by text query
    else if (query) {
      items = await productModel
        .find({
          $or: [
            { name: { $regex: query, $options: "i" } },
            { brand: { $regex: query, $options: "i" } },
            { catName: { $regex: query, $options: "i" } },
            { subCat: { $regex: query, $options: "i" } },
            { thirdSubCat: { $regex: query, $options: "i" } },
          ],
        })
        .populate("category")
        .skip((page - 1) * limit)
        .limit(parseInt(limit));
    } 
    else {
      return res.status(400).json({
        message: "Either 'query' or 'id' is required.",
        error: true,
        success: false,
      });
    }

    const total = items.length;

    return res.status(200).json({
      message: "Products fetched successfully",
      error: false,
      success: true,
      product: items,
      total,
      page: parseInt(page),
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    console.error("Error fetching products:", error);
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};



//Product Ram Model Controller
export const createProductRam = async (req,res) => {
    try {
      const productRam = new productRamModel({name:req.body.name})
      //  const productRam = new productRamModel({name})
        await productRam.save();
       if(!productRam){
       return res.status(400).json({
            message:"productRam is not found",
            error:true
        })
       }
      res.status(200).json({
        message:"product Ram Successfully created",
        error:false,
        product:productRam
    })

    } catch (error) {
        console.error("Error cteate Product Ram:", error);
    res.status(500).json({
      message: "An internal server error occurred while create the Product.",
      error: error.message,
    });
    }
}
export const deleteProductRam = async (req,res) => {
  try {
const products = await productRamModel.findById(req.params.id)

if (!products ){
  return res.status(400).json({
    message:"product not find to delete ",
    success:false,
  })
}

const deleteProduct = await productRamModel.findByIdAndDelete(req.params.id);
if(!deleteProduct){
  return res.status(404).json({
    message:"Ram not deleted",
    error:true,

  })
}
return res.status(200).json({
    message:"Ram  deleted",
    error:false,
    success:true

  })
} catch (error) {
     console.error("Error get in delete Product:", error);
    res.status(500).json({
      message: "An internal server error occurred while delete Product.",
      error: error.message,
    });
  }
}
export const deleteAllProductRam = async (req,res) => {
 
const {ids} = req.body
if(!ids || !Array.isArray(ids)){
  return res.status(400).json({
    error:true,
    success:false,
    message:"delete All ProductS ids not found"
  })
  
}

 try {
await productRamModel.deleteMany({ _id: {$in : ids}})
return res.status(200).json({
  message :"All Ram Delete Successfully",
  error:false,
  success:true
})

} catch (error) {
     console.error("Error get in delete Product Ram:", error);
    res.status(500).json({
      message: "An internal server error occurred while delete All Product.",
      error: error.message,
    });
  }
}
export const updateProductRam = async (req,res) => {
  try {
      // const productRam = new productRamModel.find(({ _id:req?.body?.id}))

     const {name} = req.body
     const { id } = req.params;
    const product = await  productRamModel.findByIdAndUpdate(
      id,
      {
       name: name,
      },
      {new: true}
    )
    if(!product){
      return res.status(400).json({
        message:"productRam update faied",
        error:true
      })
    }

     return res.status(200).json({
        message:"productRam updated",
        error:false,
        success:true,
        product:product
      })
  } catch (error) {
     console.error("Error get in update ProductRam:", error);
    res.status(500).json({
      message: "An internal server error occurred while update Product.",
      error: error.message,
    });
  }
}
export const getAllProductRam = async (req,res) => {
  try {
    

     const productRam = await productRamModel.find()
if (!productRam){
  return res.status(400).json({
    message:"product Ram not find ",
    success:false,
  })
}
 return res.status(200).json({
    message:"product successfully find  ",
    success:true,
    productRams: productRam,
  })
  } catch (error) {
     console.error("Error get all Product:", error);
    res.status(500).json({
      message: "An internal server error occurred while get all Product.",
      error: error.message,
    });
  }
}
export const getProductRam = async (req,res) => {
  try {
    

     const productRam = await productRamModel.findById( req.params.id)
if (!productRam){
  return res.status(400).json({
    message:"product Ram not find ",
    success:false,
  })
}
 return res.status(200).json({
    message:"product successfully find  ",
    success:true,
    productRams: productRam,
  })
  } catch (error) {
     console.error("Error get all Product:", error);
    res.status(500).json({
      message: "An internal server error occurred while get all Product.",
      error: error.message,
    });
  }
}
//Product Weight Model Controller
export const createProductWeight = async (req,res) => {
    try {
      const productWeight = new productWeightModel({name:req.body.name})
      //  const productRam = new productRamModel({name})
        await productWeight.save();
       if(!productWeight){
       return res.status(400).json({
            message:"productWeight is not found",
            error:true
        })
       }
      res.status(200).json({
        message:"productWeight Successfully created",
        error:false,
        productWeight:productWeight
    })

    } catch (error) {
        console.error("Error cteate productWeight:", error);
    res.status(500).json({
      message: "An internal server error occurred while create the productWeight.",
      error: error.message,
    });
    }
}
export const deleteProductWeight = async (req,res) => {
  try {
const products = await productWeightModel.findById(req.params.id)

if (!products ){
  return res.status(400).json({
    message:"product not find to delete ",
    success:false,
  })
}

const deleteProduct = await productWeightModel.findByIdAndDelete(req.params.id);
if(!deleteProduct){
  return res.status(404).json({
    message:"Ram not deleted",
    error:true,

  })
}
return res.status(200).json({
    message:"Ram  deleted",
    error:false,
    success:true

  })
} catch (error) {
     console.error("Error get in delete Product:", error);
    res.status(500).json({
      message: "An internal server error occurred while delete Product.",
      error: error.message,
    });
  }
}
export const deleteAllProductWeight = async (req,res) => {
 
const {ids} = req.body
if(!ids || !Array.isArray(ids)){
  return res.status(400).json({
    error:true,
    success:false,
    message:"delete All ProductS ids not found"
  })
  
}

 try {
await productWeightModel.deleteMany({ _id: {$in : ids}})
return res.status(200).json({
  message :"All Ram Delete Successfully",
  error:false,
  success:true
})

} catch (error) {
     console.error("Error get in delete Product Ram:", error);
    res.status(500).json({
      message: "An internal server error occurred while delete All Product.",
      error: error.message,
    });
  }
}
export const updateProductWeight = async (req,res) => {
  try {
      // const productRam = new productRamModel.find(({ _id:req?.body?.id}))

     const {name} = req.body
     const { id } = req.params;
    const product = await  productWeightModel.findByIdAndUpdate(
      id,
      {
       name: name,
      },
      {new: true}
    )
    if(!product){
      return res.status(400).json({
        message:"productRam update faied",
        error:true
      })
    }

     return res.status(200).json({
        message:"productRam updated",
        error:false,
        success:true,
        productWeight:product
      })
  } catch (error) {
     console.error("Error get in update ProductRam:", error);
    res.status(500).json({
      message: "An internal server error occurred while update Product.",
      error: error.message,
    });
  }
}
export const getAllProductWeight = async (req,res) => {
  try {
    

     const productWeight = await productWeightModel.find()
if (!productWeight){
  return res.status(400).json({
    message:"productWeight not find ",
    success:false,
  })
}
 return res.status(200).json({
    message:"productWeight successfully find  ",
    success:true,
    productWeight: productWeight,
  })
  } catch (error) {
     console.error("Error get all productWeight:", error);
    res.status(500).json({
      message: "An internal server error occurred while get all productWeight.",
      error: error.message,
    });
  }
}
export const getProductWeight = async (req,res) => {
  try {
    

     const productWeight = await productWeightModel.findById( req.params.id)
if (!productWeight){
  return res.status(400).json({
    message:"product Ram not find ",
    success:false,
  })
}
 return res.status(200).json({
    message:"product successfully find  ",
    success:true,
    productWeight: productWeight,
  })
  } catch (error) {
     console.error("Error get all Product:", error);
    res.status(500).json({
      message: "An internal server error occurred while get all Product.",
      error: error.message,
    });
  }
}



// test api
export const uploadProductImages = async (req, res) => {
  try {
    const files = req.files;

    if (!files || files.length === 0) {
      return res.status(400).json({
        success: false,
        error: true,
        message: "No image files found.",
      });
    }

    const uploadOptions = {
      folder: "products",
      use_filename: true,
      unique_filename: true, // ensures each image gets a unique name
      overwrite: false,
    };

    // ✅ Local variable for this request only
    const uploadedImages = await Promise.all(
      files.map(
        (file) =>
          new Promise((resolve, reject) => {
            const uploadStream = cloudinary.uploader.upload_stream(
              uploadOptions,
              (err, result) => {
                if (err) return reject(err);
                resolve(result.secure_url);
              }
            );
            streamifier.createReadStream(file.buffer).pipe(uploadStream);
          })
      )
    );

    return res.status(200).json({
      success: true,
      error: false,
      images: uploadedImages,
      message: "Images uploaded successfully.",
    });
  } catch (error) {
    console.error("Image upload error:", error);
    return res.status(500).json({
      success: false,
      error: true,
      message:
        error.message ||
        "An unexpected error occurred during uploadProductImages.",
    });
  }
};

export const uploadBannerImages = async (req, res) => {
  try {
    const files = req.files;

    if (!files || files.length === 0) {
      return res.status(400).json({
        success: false,
        error: true,
        message: "No image files found.",
      });
    }

    const uploadOptions = {
      folder: "productBanner",
      use_filename: true,
      unique_filename: true, // ensures each image gets a unique name
      overwrite: false,
    };

    // ✅ Local variable for this request only
    const uploadedImages = await Promise.all(
      files.map(
        (file) =>
          new Promise((resolve, reject) => {
            const uploadStream = cloudinary.uploader.upload_stream(
              uploadOptions,
              (err, result) => {
                if (err) return reject(err);
                resolve(result.secure_url);
              }
            );
            streamifier.createReadStream(file.buffer).pipe(uploadStream);
          })
      )
    );

    return res.status(200).json({
      success: true,
      error: false,
      bannerImages: uploadedImages,
      message: "Images uploaded successfully.",
    });
  } catch (error) {
    console.error("Image upload error:", error);
    return res.status(500).json({
      success: false,
      error: true,
      message:
        error.message ||
        "An unexpected error occurred during uploadProductBannerImages.",
    });
  }
};

export const removeImageFromCloudnairy = async (req, res) => {
  try {
    const imageUrl = req.query.img;

    if (!imageUrl) {
      return res.status(400).json({
        message: "Image URL is missing.",
        success: false,
      });
    }

    // Example URL:
    // https://res.cloudinary.com/demo/image/upload/v1731341234/homeSlides/abc123.jpg
    const urlParts = imageUrl.split("/");

    const fileWithExt = urlParts[urlParts.length - 1]; // abc123.jpg
    const folderName = urlParts[urlParts.length - 2]; // homeSlides

    // ✅ Combine folder + filename (without extension)
    const publicId = `${folderName}/${fileWithExt.split(".")[0]}`; // homeSlides/abc123

    const response = await cloudinary.uploader.destroy(publicId);

    if (response.result === "ok") {
      return res.status(200).json({
        success: true,
        message: "Image successfully deleted from Cloudinary.",
        result: response,
      });
    } else {
      return res.status(404).json({
        success: false,
        message: "Image not found on Cloudinary.",
        result: response,
      });
    }
  } catch (error) {
    console.error("Error deleting image from Cloudinary:", error);
    return res.status(500).json({
      success: false,
      message:
        "An internal server error occurred while deleting the image.",
      error: error.message,
    });
  }
};

// export const createProduct = async (req, res) => {
//   try {
//     const {
//       name,
//       description,
//       brand,
//       price,
//       oldPrice,
//       catName,
//       catId,
//       subCatId,
//       subCat,
//       thirdSubCat,
//       thirdSubCatId,
//       countInStock,
//       rating,
//       isFeatured,
//       discount, // optional if manually entered
//       proCatRam,
//       size,
//       isFeaturedBanner,
//       productWeight,
//       category,
//       bannerTitle
//     } = req.body;

//     // Handle image uploads from req.files (if provided)
//     let images = [];
//     let bannerImages = [];

//     if (req.files && req.files.length > 0) {
//       const imageFiles = req.files.filter(f => f.fieldname === "images");
//       const bannerFiles = req.files.filter(f => f.fieldname === "bannerImages");

//       if (imageFiles.length > 0) {
//         images = await Promise.all(
//           imageFiles.map(
//             file =>
//               new Promise((resolve, reject) => {
//                 const uploadStream = cloudinary.uploader.upload_stream(
//                   { use_filename: true, unique_filename: true, overwrite: false },
//                   (err, result) => {
//                     if (err) return reject(err);
//                     resolve(result.secure_url);
//                   }
//                 );
//                 streamifier.createReadStream(file.buffer).pipe(uploadStream);
//               })
//           )
//         );
//       }

//       if (bannerFiles.length > 0) {
//         bannerImages = await Promise.all(
//           bannerFiles.map(
//             file =>
//               new Promise((resolve, reject) => {
//                 const uploadStream = cloudinary.uploader.upload_stream(
//                   { folder: "productBanners", use_filename: true, unique_filename: true, overwrite: false },
//                   (err, result) => {
//                     if (err) return reject(err);
//                     resolve(result.secure_url);
//                   }
//                 );
//                 streamifier.createReadStream(file.buffer).pipe(uploadStream);
//               })
//           )
//         );
//       }
//     }

//     // Calculate discount if oldPrice and price are provided
//     let finalDiscount = discount;
//     if (oldPrice && price && oldPrice > 0) {
//       finalDiscount = Math.round(((oldPrice - price) / oldPrice) * 100);
//     }

//     const product = new productModel({
//       name,
//       description,
//       images,
//       brand,
//       price,
//       oldPrice,
//       category,
//       catName,
//       catId,
//       subCatId,
//       subCat,
//       thirdSubCat,
//       thirdSubCatId,
//       countInStock,
//       rating,
//       isFeatured,
//       discount: finalDiscount || 0,
//       proCatRam,
//       size,
//       isFeaturedBanner,
//       productWeight,
//       bannerImages,
//       bannerTitle
//     });

//     await product.save();

//     res.status(200).json({
//       message: "Product created successfully",
//       error: false,
//       product
//     });
//   } catch (error) {
//     console.error("Error creating product:", error);
//     res.status(500).json({
//       message: "An internal server error occurred while creating the product.",
//       error: error.message
//     });
//   }
// };
// export const createProduct = async (req, res) => {
//   try {
//     const {
//       name, description, images, bannerImages, bannerTitle,
//       brand, price, oldPrice, category, catName, catId, subCatId,
//       subCat, thirdSubCat, thirdSubCatId, countInStock, rating,
//       isFeatured, discount, proCatRam, size, productWeight, isFeaturedBanner
//     } = req.body;

//     // Make sure images arrays exist
//     const product = new productModel({
//       name,
//       description,
//       images: images || [],
//       bannerImages: bannerImages || [],
//       bannerTitle,
//       brand,
//       price,
//       oldPrice,
//       category,
//       catName,
//       catId,
//       subCatId,
//       subCat,
//       thirdSubCat,
//       thirdSubCatId,
//       countInStock,
//       rating,
//       isFeatured,
//       discount: discount || 0,
//       proCatRam,
//       size,
//       productWeight,
//       isFeaturedBanner
//     });

//     await product.save();

//     res.status(200).json({
//       message: "Product created successfully",
//       error: false,
//       product
//     });
//   } catch (error) {
//     console.error("Error creating product:", error);
//     res.status(500).json({ message: error.message, error: true });
//   }
// };
// export const createProduct = async (req, res) => {
//   try {
//     const { name, description,  bannerImages, bannerTitle,
//       brand, price, oldPrice, category, catName, catId, subCatId,
//       subCat, thirdSubCat, thirdSubCatId, countInStock, rating,
//       isFeatured, discount, proCatRam, size, productWeight, isFeaturedBanner ,images = [] } = req.body;

//     // ❌ Basic validation
//     if (!name || name.trim() === "") {
//       return res.status(400).json({
//         success: false,
//         message: "Category name is required",
//       });
//     }

   

//     // ✅ Ensure valid image URLs
//     const validImages = Array.isArray(images)
//       ? images.filter((img) => typeof img === "string" && img.startsWith("http"))
//       : [];
//       const validBannerImages = Array.isArray(bannerImages)
//       ? bannerImages.filter((img) => typeof img === "string" && img.startsWith("http"))
//       : [];

//     // 🆕 Create and save category
     
// const product = new productModel({
//       name,
//       description,
//       images: validImages,
//       bannerImages: validBannerImages  ,
//       bannerTitle,
//       brand,
//       price,
//       oldPrice,
//       category,
//       catName,
//       catId,
//       subCatId,
//       subCat,
//       thirdSubCat,
//       thirdSubCatId,
//       countInStock,
//       rating,
//       isFeatured,
//       discount: discount || 0,
//       proCatRam,
//       size,
//       productWeight,
//       isFeaturedBanner
//     });
//     const savedCategory = await product.save();

//     return res.status(201).json({
//       success: true,
//       category: savedCategory,
//       message: "Category created successfully",
//     });
//   } catch (error) {
//     console.error("createCategory error:", error);
//     return res.status(500).json({
//       success: false,
//       message: error.message || "Failed to create category",
//     });
//   }
// };

export const createProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      bannerImages = [],
      bannerTitle,
      brand,
      price,
      oldPrice,
      category,
      catName,
      catId,
      subCatId,
      subCat,
      thirdSubCat,
      thirdSubCatId,
      countInStock,
      rating,
      isFeatured,
      discount,
      proCatRam,
      size,
      productWeight,
      isFeaturedBanner,
      images = []
    } = req.body;

    // ------------------- Validation -------------------
    if (!name || name.trim() === "") {
      return res.status(400).json({ success: false, message: "Product name is required" });
    }

    if (!images || !Array.isArray(images) || images.length === 0) {
      return res.status(400).json({ success: false, message: "At least one product image is required" });
    }

    if (price < 0 || oldPrice < 0) {
      return res.status(400).json({ success: false, message: "Price must be a positive number" });
    }

    // ------------------- Filter Images -------------------
    const validImages = images?.filter(img => typeof img === "string" && img.startsWith("http"));
    const validBannerImages = Array.isArray(bannerImages)
      ? bannerImages.filter(img => typeof img === "string" && img.startsWith("http"))
      : [];

    // ------------------- Create Product -------------------
    const product = new productModel({
      name,
      description,
      images: validImages,
      bannerImages: validBannerImages,
      bannerTitle,
      brand,
      price,
      oldPrice,
      category,
      catName,
      catId,
      subCatId,
      subCat,
      thirdSubCat,
      thirdSubCatId,
      countInStock,
      rating,
      isFeatured,
      discount: discount || 0,
      proCatRam: Array.isArray(proCatRam) ? proCatRam : [],
      size: Array.isArray(size) ? size : [],
      productWeight: Array.isArray(productWeight) ? productWeight : [],
      isFeaturedBanner: !!isFeaturedBanner
    });

    const savedProduct = await product.save();

    return res.status(201).json({
      success: true,
      product: savedProduct,
      message: "Product created successfully"
    });

  } catch (error) {
    console.error("createProduct error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to create product"
    });
  }
};
//  export const updateProduct = async (req, res) => {
//   try {
//     const {
//       name,
//       description,
//       brand,
//       price,
//       oldPrice,
//       catName,
//       catId,
//       subCatId,
//       subCat,
//       thirdSubCat,
//       thirdSubCatId,
//       countInStock,
//       rating,
//       isFeatured,
//       discount, // optional if manually entered
//       proCatRam,
//       size,
//       isFeaturedBanner,
//       productWeight,
//       category,
//       bannerTitle
//     } = req.body;

//     const product = await productModel.findById(req.params.id);
//     if (!product) {
//       return res.status(404).json({
//         message: "Product not found",
//         success: false,
//       });
//     }

//     // Handle new image uploads (if any)
//     let newImages = [];
//     let newBannerImages = [];

//     if (req.files && req.files.length > 0) {
//       const imageFiles = req.files.filter(f => f.fieldname === "images");
//       const bannerFiles = req.files.filter(f => f.fieldname === "bannerImages");

//       if (imageFiles.length > 0) {
//         newImages = await Promise.all(
//           imageFiles.map(
//             file =>
//               new Promise((resolve, reject) => {
//                 const uploadStream = cloudinary.uploader.upload_stream(
//                   { use_filename: true, unique_filename: true, overwrite: false },
//                   (err, result) => {
//                     if (err) return reject(err);
//                     resolve(result.secure_url);
//                   }
//                 );
//                 streamifier.createReadStream(file.buffer).pipe(uploadStream);
//               })
//           )
//         );
//       }

//       if (bannerFiles.length > 0) {
//         newBannerImages = await Promise.all(
//           bannerFiles.map(
//             file =>
//               new Promise((resolve, reject) => {
//                 const uploadStream = cloudinary.uploader.upload_stream(
//                   { folder: "productBanners", use_filename: true, unique_filename: true, overwrite: false },
//                   (err, result) => {
//                     if (err) return reject(err);
//                     resolve(result.secure_url);
//                   }
//                 );
//                 streamifier.createReadStream(file.buffer).pipe(uploadStream);
//               })
//           )
//         );
//       }
//     }

//     // Merge old and new images (if any)
//     const updatedImages = newImages.length > 0 ? [...product.images, ...newImages] : product.images;
//     const updatedBannerImages = newBannerImages.length > 0 ? [...product.bannerImages, ...newBannerImages] : product.bannerImages;

//     // Calculate discount
//     let finalDiscount = discount;
//     if (oldPrice && price && oldPrice > 0) {
//       finalDiscount = Math.round(((oldPrice - price) / oldPrice) * 100);
//     }

//     // Update product
//     product.name = name || product.name;
//     product.description = description || product.description;
//     product.brand = brand || product.brand;
//     product.price = price || product.price;
//     product.oldPrice = oldPrice || product.oldPrice;
//     product.catName = catName || product.catName;
//     product.catId = catId || product.catId;
//     product.subCatId = subCatId || product.subCatId;
//     product.subCat = subCat || product.subCat;
//     product.thirdSubCat = thirdSubCat || product.thirdSubCat;
//     product.thirdSubCatId = thirdSubCatId || product.thirdSubCatId;
//     product.countInStock = countInStock || product.countInStock;
//     product.rating = rating || product.rating;
//     product.isFeatured = isFeatured ?? product.isFeatured;
//     product.discount = finalDiscount ?? product.discount;
//     product.proCatRam = proCatRam || product.proCatRam;
//     product.size = size || product.size;
//     product.isFeaturedBanner = isFeaturedBanner ?? product.isFeaturedBanner;
//     product.productWeight = productWeight || product.productWeight;
//     product.category = category || product.category;
//     product.bannerTitle = bannerTitle || product.bannerTitle;
//     product.images = updatedImages;
//     product.bannerImages = updatedBannerImages;

//     await product.save();

//     return res.status(200).json({
//       message: "Product updated successfully",
//       error: false,
//       product,
//     });
//   } catch (error) {
//     console.error("Error updating product:", error);
//     return res.status(500).json({
//       message: "An internal server error occurred while updating the product.",
//       error: error.message,
//     });
//   }
// };


export const updateProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      images = [],
      bannerImages = [],
      bannerTitle,
      isFeaturedBanner,
      brand,
      price,
      oldPrice,
      catName,
      catId,
      subCatId,
      subCat,
      thirdSubCat,
      thirdSubCatId,
      countInStock,
      rating,
      isFeatured,
      discount,
      proCatRam,
      size,
      productWeight,
    } = req.body;

    //   Filter out invalid URLs (Vercel-safe)
    const validImages = Array.isArray(images)
      ? images.filter((img) => typeof img === "string" && img.startsWith("http"))
      : [];

    const validBannerImages = Array.isArray(bannerImages)
      ? bannerImages.filter((img) => typeof img === "string" && img.startsWith("http"))
      : [];

    //   Find and update the product
    const updatedProduct = await productModel.findByIdAndUpdate(
      req.params.id,
      {
        ...(name && { name }),
        ...(description && { description }),
        ...(validImages.length > 0 && { images: validImages }),
        ...(validBannerImages.length > 0 && { bannerImages: validBannerImages }),
        ...(bannerTitle && { bannerTitle }),
        ...(brand && { brand }),
        ...(price && { price }),
        ...(oldPrice && { oldPrice }),
        ...(catName && { catName }),
        ...(catId && { catId }),
        ...(subCatId && { subCatId }),
        ...(subCat && { subCat }),
        ...(thirdSubCat && { thirdSubCat }),
        ...(thirdSubCatId && { thirdSubCatId }),
        ...(countInStock && { countInStock }),
        ...(rating && { rating }),
        ...(isFeatured !== undefined && { isFeatured }),
        ...(isFeaturedBanner !== undefined && { isFeaturedBanner }),
        ...(discount && { discount }),
        ...(proCatRam && { proCatRam }),
        ...(size && { size }),
        ...(productWeight && { productWeight }),
      },
      { new: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({
        success: false,
        message: "Product not found or update failed",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Product updated successfully",
      product: updatedProduct,
    });
  } catch (error) {
    console.error("Error in updateProduct:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error while updating product",
      error: error.message,
    });
  }
};
 
// export const deleteProduct = async (req, res) => {
//   try {
//     const productId = req.params.id;
//     const category = await productModel.findById(productId).populate('category');

//     if (!category) {
//       return res.status(404).json({
//         success: false,
//         message: "Category not found",
//       });
//     }

//     // ✅ Helper: safely delete Cloudinary images
//     const deleteCloudinaryImages = async (images = []) => {
//       for (const img of images) {
//         try {
//           // Extract Cloudinary public ID
//           const parts = img.split("/");
//           const fileWithExt = parts.pop();
//           const folder = parts.slice(-1)[0]; // optional, just for clarity
//           const publicId = `${folder}/${fileWithExt.split(".")[0]}`;
//           await cloudinary.uploader.destroy(publicId);
//         } catch (err) {
//           console.warn("Failed to delete image:", img, err.message);
//         }
//       }
//     };

//     //   Delete all nested subcategories (level 2 and 3)
     

//     // ✅ Delete main category images
//     if (category.images?.length > 0) {
//       await deleteCloudinaryImages(category.images);
//     }

//     // ✅ Delete main category document
//     await productModel.findByIdAndDelete(productId);

//     return res.status(200).json({
//       success: true,
//       message: "Category and all nested subcategories deleted successfully.",
//     });
//   } catch (error) {
//     console.error("deleteCategory error:", error);
//     return res.status(500).json({
//       success: false,
//       message:
//         error.message ||
//         "An unexpected error occurred while deleting the category.",
//     });
//   }
// };
export const deleteProduct = async (req, res) => {
  try {
    const productId = req.params.id;

    // 🔍 Find the product
    const product = await productModel.findById(productId).populate("category");
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    // ✅ Helper: safely delete Cloudinary images
    // const deleteCloudinaryImages = async (images = []) => {
    //   for (const img of images) {
    //     try {
    //       // Extract everything after /upload/ and remove extension
    //       const parts = img.split("/upload/")[1];
    //       const publicId = parts.split(".")[0];
    //       if (publicId) {
    //         await cloudinary.uploader.destroy(publicId);
    //       }
    //     } catch (err) {
    //       console.warn("Failed to delete image:", img, err.message);
    //     }
    //   }
    // };
const deleteCloudinaryImages = async (images = []) => {
      for (const img of images) {
        try {
          // Extract Cloudinary public ID
          const parts = img.split("/");
          const fileWithExt = parts.pop();
          const folder = parts.slice(-1)[0]; // optional, just for clarity
          const publicId = `${folder}/${fileWithExt.split(".")[0]}`;
          await cloudinary.uploader.destroy(publicId);
        } catch (err) {
          console.warn("Failed to delete image:", img, err.message);
        }
      }
    };
    // 🧹 Delete product images and banners
    if (product.images?.length > 0) {
      await deleteCloudinaryImages(product.images);
    }

    if (product.bannerImages?.length > 0) {
      await deleteCloudinaryImages(product.bannerImages);
    }

    // 🗑️ Delete the product document
    await productModel.findByIdAndDelete(productId);

    return res.status(200).json({
      success: true,
      message: "Product deleted successfully.",
    });
  } catch (error) {
    console.error("deleteProduct error:", error);
    return res.status(500).json({
      success: false,
      message:
        error.message ||
        "An unexpected error occurred while deleting the product.",
    });
  }
};

export const deleteAllProduct = async (req, res) => {
  try {
    const { ids } = req.body;

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No product IDs provided for deletion.",
      });
    }

    // ✅ Helper: safely delete Cloudinary images
    const deleteCloudinaryImages = async (images = []) => {
      for (const img of images) {
        try {
          const parts = img.split("/upload/")[1];
          const publicId = parts?.split(".")[0];
          if (publicId) {
            await cloudinary.uploader.destroy(publicId);
          }
        } catch (err) {
          console.warn("Failed to delete image:", img, err.message);
        }
      }
    };

    // ✅ Loop through products and delete images
    for (const id of ids) {
      const product = await productModel.findById(id);

      if (!product) {
        console.warn(`Product with ID ${id} not found — skipping.`);
        continue;
      }

      if (product.images?.length > 0) {
        await deleteCloudinaryImages(product.images);
      }

      if (product.bannerImages?.length > 0) {
        await deleteCloudinaryImages(product.bannerImages);
      }
    }

    // ✅ Delete all products from DB
    await productModel.deleteMany({ _id: { $in: ids } });

    return res.status(200).json({
      success: true,
      message: "All selected products deleted successfully.",
    });
  } catch (error) {
    console.error("deleteAllProduct error:", error);
    return res.status(500).json({
      success: false,
      message:
        error.message ||
        "An internal server error occurred while deleting all products.",
    });
  }
};