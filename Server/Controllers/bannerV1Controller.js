// import { v2 as cloudinary } from 'cloudinary';
// import fs from 'fs'
// import bannerModelV1 from '../Models/bannerModelV1.js';
// cloudinary.config({
//   cloud_name: process.env.CLOUDNAIRY_CONFIG_CLOUD_NAME,
//   api_key :process.env.CLOUDNAIRY_CONFIG_API_KEY,
//   api_secret :process.env.CLOUDNAIRY_CONFIG_API_SECRET,
//   secure:true

// })
// var imagesArray = [];


// export const uploadHomeBannerV1Images = async (req,res)=>{

// try {
// imagesArray = [];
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
// images:uploadedImages,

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
// export const createHomeBannerV1 = async (req,res)=>{
//   try {
// const {images , bannerTitle, catId, subCatId, thirdSubCatId, price, alignInfo, } = req.body;

// let slider = new bannerModelV1({
//     images:images,
//     bannerTitle:bannerTitle,
//     catId:catId,
//     subCatId:subCatId,
//     thirdSubCatId:thirdSubCatId,
//     price:price,
//     alignInfo:alignInfo
// })
// if(!slider){
//     return res.status(401).json({
//         error:true,
//         success:false,
//         message:"HomebannerV1  not found "
//     })
// }

// slider = await slider.save();
// imagesArray= [];
// return res.status(200).json({
//   message:"Home BannerV1 created",
//   data:slider
// });

//   } catch (error) {
//      console.error('images create HomeBannerV1  :', error); 
       
//     return res.status(500).json({
//       message: error.message || 'An unexpected error occurred during  create Home BannerV1  .',
//       error: true,
//       success: false,
//     }); 
//   }
// }
// export const getHomeBannerV1 = async (req,res) => {
//   try {
//     const slide = await bannerModelV1.find();
//     if(!slide){
//         return res.status(404).json({
//       message:"home Slide not found",
//       error:true,
//       success:false
//         })
//     }
   
//     return res.status(200).json({
//       error:false,
//       success:true,
//       data:slide
//     })
//   } catch (error) {
//      console.error('get category  :', error); 
       
//     return res.status(500).json({
//       message: error.message || 'An unexpected error occurred during  get category  .',
//       error: true,
//       success: false,
//     }); 
//   }
// }
// export const getBannerByIdV1 = async (req,res) => {
//   try {
//     const slide = await bannerModelV1.findById(req.params.id);
     
//  if (!slide){
//   res.status(500).json({
//     message: " the slide with the given id was not found",
//     success:false,
//     error:true
//   })
//  }  
//   return res.status(200).json({
//       message:   'the slide with the given id  found  .',
//       error: false,
//       success: true,
//       data:slide
//     }); 
//   } catch (error) {
   
//     return res.status(500).json({
//       message: error.message || 'An unexpected error occurred during  get category Count  .',
//       error: true,
//       success: false,
//     }); 
//   }
// }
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
// export const deleteHomeBannerV1 = async (req, res) => {
//   try {
//     const slide = await bannerModelV1.findById(req.params.id);

//     if (!slide) {
//       return res.status(404).json({
//         message: "slide not found",
//         success: false,
//       });
//     }

//     //  Delete category images (Cloudinary)
//     if (slide.images && slide.images.length > 0) {
//       for (const imgUrl of slide.images) {
//         const urlArr = imgUrl.split("/");
//         const image = urlArr[urlArr.length - 1];
//         const imageName = image.split(".")[0];

//         await cloudinary.uploader.destroy(imageName);
//       }
//     }

    
//     await bannerModelV1.findByIdAndDelete(req.params.id);
// return  res.status(200).json({
//       success: true,
//       message: "Home Slide deleted successfully",
//     });
//   } catch (error) {
//     console.error("Error deleting slide:", error);
//     res.status(500).json({
//       message: "An internal server error occurred while deleting the slide.",
//       error: error.message,
//     });
//   }
// };
// export const deleteAllHomeBannerV1 = async (req,res) => {
 
// const {ids} = req.body
// if(!ids || !Array.isArray(ids)){
//   return res.status(400).json({
//     error:true,
//     success:false,
//     message:"delete All ProductS ids not found"
//   })
  
// }
// for(let i = 0; i < ids?.length ; i++ ){
//   const slide =  await bannerModelV1.findById(ids[i])
//   const images = slide.images;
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
// await bannerModelV1.deleteMany({ _id: {$in : ids}})
// return res.status(200).json({
//   message :"All Home Slider Delete Successfully",
//   error:false,
//   success:true
// })

// } catch (error) {
//      console.error("Error get in deleteAllHomeSlide:", error);
//     res.status(500).json({
//       message: "An internal server error occurred while deleteAllHomeSlide.",
//       error: error.message,
//     });
//   }
// }
// export const updateHomeBannerV1 = async (req,res) => {
//   try {
//      const {images , bannerTitle, catId, subCatId, thirdSubCatId, price, alignInfo } = req.body;


//   const slide = await bannerModelV1.findByIdAndUpdate(
//     req.params.id,{
//     images:imagesArray.length>0 ? imagesArray[0]: images,
//     bannerTitle:bannerTitle,
//     catId:catId,
//     subCatId:subCatId,
//     thirdSubCatId:thirdSubCatId,
//     price:price,
//     alignInfo:alignInfo
//     },
//     { new: true }
//   );
//   if(!slide){
//     return res.status(401).json({
//     message:"slide can't be Updated",
//     success:false
//     })
//   }
//   imagesArray = [];
//   return res.status(200).json({
//     message:"slide can be Updated",
//     success:true,
//     data:slide
//   })
// }catch (error) {
//     console.error("Error update category:", error);
//     res.status(500).json({
//       message: "An internal server error occurred while updating the category.",
//       error: error.message,
//     });
//   }
// }


// export const getAllBannerByCatId = async (req,res) => {
//   try {
//     const page = parseInt(req.query.page) || 1;
//     const perPage = parseInt(req.query.perPage) || 1000 ;
//     const totalPosts = await productModel.countDocuments() ;
//     const totalPages = Math.ceil(totalPosts / perPage ) ;
// if(page> totalPages){
//   return res.status(400).json({
//     message:"page not foud ",
//     success:false
//   })
// }

//      const banner = await bannerModelV1.find({catId: req.params.id}).populate("category")
//      .skip((page - 1)*perPage)
//      .limit(perPage)
//      .exec();
// if (!banner){
//   return res.status(400).json({
//     message:"banner not find ",
//     success:false,
//   })
// }
//  return res.status(200).json({
//     message:"banner successfully find  ",
//     success:true,
//     banner: banner,
//     page:page,
//     totalPages:totalPages
//   })
//   } catch (error) {
//      console.error("Error get all banner:", error);
//     res.status(500).json({
//       message: "An internal server error occurred while get all banner.",
//       error: error.message,
//     });
//   }
// }
// export const getAllBannerBySubCatId = async (req,res) => {
//   try {
//     const page = parseInt(req.query.page) || 1;
//     const perPage = parseInt(req.query.perPage) || 1000 ;
//     const totalPosts = await productModel.countDocuments() ;
//     const totalPages = Math.ceil(totalPosts / perPage ) ;
// if(page> totalPages){
//   return res.status(400).json({
//     message:"page not foud ",
//     success:false
//   })
// }

//      const banner = await bannerModelV1.find({subCatId: req.params.id}).populate("category")
//      .skip((page - 1)*perPage)
//      .limit(perPage)
//      .exec();
// if (!banner){
//   return res.status(400).json({
//     message:"product not find ",
//     success:false,
//   })
// }
//  return res.status(200).json({
//     message:"product successfully find  ",
//     success:true,
//     banner: banner,
//     page:page,
//     totalPages:totalPages
//   })
//   } catch (error) {
//      console.error("Error get all banner:", error);
//     res.status(500).json({
//       message: "An internal server error occurred while get all banner.",
//       error: error.message,
//     });
//   }
// }
// export const getAllBannerByThirdLevelCatId = async (req,res) => {
//   try {
//     const page = parseInt(req.query.page) || 1;
//     const perPage = parseInt(req.query.perPage) || 1000 ;
//     const totalPosts = await productModel.countDocuments() ;
//     const totalPages = Math.ceil(totalPosts / perPage ) ;
// if(page> totalPages){
//   return res.status(400).json({
//     message:"page not foud ",
//     success:false
//   })
// }

//      const banner = await bannerModelV1.find({thirdSubCatId: req.params.id}).populate("category")
//      .skip((page - 1)*perPage)
//      .limit(perPage)
//      .exec();
// if (!banner){
//   return res.status(400).json({
//     message:"banner not find ",
//     success:false,
//   })
// }
//  return res.status(200).json({
//     message:"banner successfully find  ",
//     success:true,
//     banner: banner,
//     page:page,
//     totalPages:totalPages
//   })
//   } catch (error) {
//      console.error("Error get all banner:", error);
//     res.status(500).json({
//       message: "An internal server error occurred while get all banner.",
//       error: error.message,
//     });
//   }
// }
// // export const getCategory = async (req,res) => {
// //   try {

// //     const banner = await bannerModelV1.findById(req.params.id);
// //     if(!banner){
// //       return res.status(500).json({
// //       message: 'the category With the given Id was not found  .',
// //       error: true,
// //       success: false,
// //     }); 
// //     }
    
// //     return res.status(200).json({
// //       message:"upload success for rootCategpries",
// //       error:false,
// //       success:true,
// //       data:rootCategories
// //     })
// //   } catch (error) {
// //      console.error('get banner  :', error); 
       
// //     return res.status(500).json({
// //       message: error.message || 'An unexpected error occurred during  get category  .',
// //       error: true,
// //       success: false,
// //     }); 
// //   }
// // }





import { v2 as cloudinary } from "cloudinary";
import bannerModelV1 from "../Models/bannerModelV1.js";

// ✅ Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDNAIRY_CONFIG_CLOUD_NAME,
  api_key: process.env.CLOUDNAIRY_CONFIG_API_KEY,
  api_secret: process.env.CLOUDNAIRY_CONFIG_API_SECRET,
  secure: true,
});

let imagesArray = [];

/* ==============================
   UPLOAD HOME BANNER IMAGES
================================ */
export const uploadHomeBannerV1Images = async (req, res) => {
  try {
    imagesArray = [];
    const images = req.files;

    if (!images || images.length === 0) {
      return res.status(400).json({
        error: true,
        message: "No images found in request.",
      });
    }

    const uploadPromises = images.map(async (file) => {
      // Upload directly from memory buffer
      const result = await cloudinary.uploader.upload_stream(
        { folder: "banners" },
        (error, uploadResult) => {
          if (error) throw new Error(error.message);
          return uploadResult;
        }
      );
      return result;
    });

    // ✅ Upload all images
    const uploadedImages = await Promise.all(
      images.map((file) => {
        return new Promise((resolve, reject) => {
          const uploadStream = cloudinary.uploader.upload_stream(
            { folder: "banners" },
            (error, result) => {
              if (error) reject(error);
              else resolve(result.secure_url);
            }
          );
          uploadStream.end(file.buffer);
        });
      })
    );

    imagesArray = uploadedImages;

    return res.status(200).json({
      success: true,
      images: uploadedImages,
      message: "Images uploaded successfully.",
    });
  } catch (error) {
    console.error("Image upload failed:", error);
    return res.status(500).json({
      message:
        error.message || "An unexpected error occurred during image upload.",
      error: true,
      success: false,
    });
  }
};

/* ==============================
   CREATE BANNER
================================ */
export const createHomeBannerV1 = async (req, res) => {
  try {
    const {
      images,
      bannerTitle,
      catId,
      subCatId,
      thirdSubCatId,
      price,
      alignInfo,
    } = req.body;

    const slider = new bannerModelV1({
      images,
      bannerTitle,
      catId,
      subCatId,
      thirdSubCatId,
      price,
      alignInfo,
    });

    await slider.save();
    imagesArray = [];

    return res.status(200).json({
      message: "Home Banner V1 created successfully.",
      data: slider,
      success: true,
    });
  } catch (error) {
    console.error("Create HomeBannerV1 Error:", error);
    return res.status(500).json({
      message:
        error.message || "An unexpected error occurred during banner creation.",
      error: true,
      success: false,
    });
  }
};

/* ==============================
   GET ALL BANNERS
================================ */
export const getHomeBannerV1 = async (req, res) => {
  try {
    const slides = await bannerModelV1.find();
    return res.status(200).json({
      success: true,
      data: slides,
      message: "Home banners fetched successfully.",
    });
  } catch (error) {
    console.error("Get banners error:", error);
    return res.status(500).json({
      message: error.message || "Failed to fetch banners.",
      error: true,
      success: false,
    });
  }
};

/* ==============================
   GET BANNER BY ID
================================ */
export const getBannerByIdV1 = async (req, res) => {
  try {
    const slide = await bannerModelV1.findById(req.params.id);
    if (!slide) {
      return res.status(404).json({
        message: "Banner not found.",
        success: false,
      });
    }
    return res.status(200).json({
      success: true,
      data: slide,
      message: "Banner fetched successfully.",
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message || "Error fetching banner by ID.",
      error: true,
      success: false,
    });
  }
};

/* ==============================
   DELETE IMAGE FROM CLOUDINARY
================================ */
export const removeImageFromCloudnairy = async (req, res) => {
  try {
    const imageUrl = req.query.img;
    if (!imageUrl)
      return res.status(400).json({ message: "Image URL is missing." });

    const publicId = imageUrl.split("/").pop().split(".")[0];
    const response = await cloudinary.uploader.destroy(`banners/${publicId}`);

    return res.status(200).json({
      message: "Image deleted successfully from Cloudinary.",
      result: response,
    });
  } catch (error) {
    console.error("Error deleting Cloudinary image:", error);
    return res.status(500).json({
      message: "Error deleting image from Cloudinary.",
      error: error.message,
    });
  }
};

/* ==============================
   DELETE SINGLE BANNER
================================ */
export const deleteHomeBannerV1 = async (req, res) => {
  try {
    const slide = await bannerModelV1.findById(req.params.id);
    if (!slide)
      return res.status(404).json({ message: "Slide not found.", success: false });

    // Delete from Cloudinary
    if (slide.images?.length) {
      for (const imgUrl of slide.images) {
        const imageName = imgUrl.split("/").pop().split(".")[0];
        await cloudinary.uploader.destroy(`banners/${imageName}`);
      }
    }

    await bannerModelV1.findByIdAndDelete(req.params.id);
    return res.status(200).json({
      success: true,
      message: "Home banner deleted successfully.",
    });
  } catch (error) {
    console.error("Delete banner error:", error);
    res.status(500).json({
      message: "Error deleting banner.",
      error: error.message,
    });
  }
};

/* ==============================
   DELETE MULTIPLE BANNERS
================================ */
export const deleteAllHomeBannerV1 = async (req, res) => {
  try {
    const { ids } = req.body;
    if (!ids || !Array.isArray(ids)) {
      return res.status(400).json({
        message: "Invalid or missing IDs.",
        success: false,
      });
    }

    for (const id of ids) {
      const slide = await bannerModelV1.findById(id);
      if (slide?.images?.length) {
        for (const imgUrl of slide.images) {
          const imageName = imgUrl.split("/").pop().split(".")[0];
          await cloudinary.uploader.destroy(`banners/${imageName}`);
        }
      }
    }

    await bannerModelV1.deleteMany({ _id: { $in: ids } });

    return res.status(200).json({
      success: true,
      message: "All selected banners deleted successfully.",
    });
  } catch (error) {
    console.error("Delete all banners error:", error);
    res.status(500).json({
      message: "Error deleting multiple banners.",
      error: error.message,
    });
  }
};

/* ==============================
   UPDATE BANNER
================================ */
export const updateHomeBannerV1 = async (req, res) => {
  try {
    const {
      images,
      bannerTitle,
      catId,
      subCatId,
      thirdSubCatId,
      price,
      alignInfo,
    } = req.body;

    const updatedSlide = await bannerModelV1.findByIdAndUpdate(
      req.params.id,
      {
        images: imagesArray.length > 0 ? imagesArray : images,
        bannerTitle,
        catId,
        subCatId,
        thirdSubCatId,
        price,
        alignInfo,
      },
      { new: true }
    );

    if (!updatedSlide)
      return res.status(404).json({
        message: "Slide not found for update.",
        success: false,
      });

    imagesArray = [];

    return res.status(200).json({
      success: true,
      message: "Slide updated successfully.",
      data: updatedSlide,
    });
  } catch (error) {
    console.error("Update banner error:", error);
    res.status(500).json({
      message: "Error updating banner.",
      error: error.message,
    });
  }
};

/* ==============================
   FILTER BY CATEGORY / SUBCATEGORY / THIRD LEVEL
================================ */
export const getAllBannerByCatId = async (req, res) => {
  try {
    const banners = await bannerModelV1.find({ catId: req.params.id });
    return res.status(200).json({
      success: true,
      data: banners,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching banners by category ID.",
      error: error.message,
    });
  }
};

export const getAllBannerBySubCatId = async (req, res) => {
  try {
    const banners = await bannerModelV1.find({ subCatId: req.params.id });
    return res.status(200).json({
      success: true,
      data: banners,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching banners by subcategory ID.",
      error: error.message,
    });
  }
};

export const getAllBannerByThirdLevelCatId = async (req, res) => {
  try {
    const banners = await bannerModelV1.find({ thirdSubCatId: req.params.id });
    return res.status(200).json({
      success: true,
      data: banners,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching banners by third-level category ID.",
      error: error.message,
    });
  }
};



 