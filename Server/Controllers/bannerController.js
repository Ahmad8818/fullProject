// import { v2 as cloudinary } from 'cloudinary';
// import fs from 'fs'
// import bannerModel from '../Models/bannerModel.js';
// cloudinary.config({
//   cloud_name: process.env.CLOUDNAIRY_CONFIG_CLOUD_NAME,
//   api_key :process.env.CLOUDNAIRY_CONFIG_API_KEY,
//   api_secret :process.env.CLOUDNAIRY_CONFIG_API_SECRET,
//   secure:true

// })
// var imagesArray = [];


// export const uploadHomeBannerImages = async (req,res)=>{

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
// export const createHomeBanner = async (req,res)=>{
//   try {
// const {images } = req.body;

// let slider = new bannerModel({
//     images:images,
// })
// if(!slider){
//     return res.status(401).json({
//         error:true,
//         success:false,
//         message:"HomeSlider  not found "
//     })
// }

// slider = await slider.save();
// imagesArray= [];
// return res.status(200).json({
//   message:"Home Slider created",
//   data:slider
// });

//   } catch (error) {
//      console.error('images create HomeSlider  :', error); 
       
//     return res.status(500).json({
//       message: error.message || 'An unexpected error occurred during  create Home Slider  .',
//       error: true,
//       success: false,
//     }); 
//   }
// }
// export const getHomeBanner = async (req,res) => {
//   try {
//     const slide = await bannerModel.find();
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
// export const getBannerById = async (req,res) => {
//   try {
//     const slide = await bannerModel.findById(req.params.id);
     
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
// export const deleteHomeBanner = async (req, res) => {
//   try {
//     const slide = await bannerModel.findById(req.params.id);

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

    
//     await bannerModel.findByIdAndDelete(req.params.id);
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
// export const deleteAllHomeBanner = async (req,res) => {
 
// const {ids} = req.body
// if(!ids || !Array.isArray(ids)){
//   return res.status(400).json({
//     error:true,
//     success:false,
//     message:"delete All ProductS ids not found"
//   })
  
// }
// for(let i = 0; i < ids?.length ; i++ ){
//   const slide =  await bannerModel.findById(ids[i])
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
// await bannerModel.deleteMany({ _id: {$in : ids}})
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
// export const updateHomeBanner = async (req,res) => {
//   try {
//       const { images} = req.body
//   const slide = await bannerModel.findByIdAndUpdate(
//     req.params.id,{
//       images:imagesArray.length>0 ? imagesArray[0]: images,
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




 import { v2 as cloudinary } from "cloudinary";
import streamifier from "streamifier";
import multer from "multer";
import bannerModel from "../Models/bannerModel.js";

cloudinary.config({
  cloud_name: process.env.CLOUDNAIRY_CONFIG_CLOUD_NAME,
  api_key: process.env.CLOUDNAIRY_CONFIG_API_KEY,
  api_secret: process.env.CLOUDNAIRY_CONFIG_API_SECRET,
  secure: true,
});

let imagesArray = [];

export const uploadHomeBannerImages = async (req, res) => {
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
      folder: "homeBanner",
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
        "An unexpected error occurred during uploadHomeSlideImages.",
    });
  }
};
 
export const createHomeBanner = async (req, res) => {
  try {
    const { images } = req.body;
    const banner = new bannerModel({
      images: imagesArray.length > 0 ? imagesArray : images,
    });

    await banner.save();
    imagesArray = [];

    return res.status(200).json({
      success: true,
      message: "Home banner created successfully",
      data: banner,
    });
  } catch (error) {
    console.error("Create Home Banner Error:", error);
    return res.status(500).json({
      success: false,
      error: true,
      message: error.message || "Error creating home banner",
    });
  }
};

export const getHomeBanner = async (req, res) => {
  try {
    const banners = await bannerModel.find();
    if (!banners || banners.length === 0) {
      return res.status(404).json({
        error: true,
        success: false,
        message: "No banners found",
      });
    }

    return res.status(200).json({
      success: true,
      error: false,
      data: banners,
    });
  } catch (error) {
    console.error("Get Home Banner Error:", error);
    return res.status(500).json({
      success: false,
      error: true,
      message: error.message,
    });
  }
};

export const getBannerById = async (req, res) => {
  try {
    const banner = await bannerModel.findById(req.params.id);
    if (!banner) {
      return res.status(404).json({
        success: false,
        error: true,
        message: "Banner not found",
      });
    }

    return res.status(200).json({
      success: true,
      error: false,
      data: banner,
    });
  } catch (error) {
    console.error("Get Banner by ID Error:", error);
    return res.status(500).json({
      success: false,
      error: true,
      message: error.message,
    });
  }
};

 
export const deleteHomeBanner = async (req, res) => {
  try {
    const banner = await bannerModel.findById(req.params.id);
    if (!banner) {
      return res.status(404).json({
        success: false,
        message: "Banner not found",
      });
    }


    // ✅ Delete images from Cloudinary safely (handles folder paths)
    if (banner.images && banner.images.length > 0) {
      for (const imgUrl of banner.images) {
        // Example URL: https://res.cloudinary.com/demo/image/upload/v1731341234/homeSlides/abc123.jpg
        const urlParts = imgUrl.split("/");
        const fileWithExtension = urlParts[urlParts.length - 1]; // abc123.jpg
        const folderName = urlParts[urlParts.length - 2]; // homeSlides

        const publicId = `${folderName}/${fileWithExtension.split(".")[0]}`; // ✅ homeSlides/abc123

        try {
          const result = await cloudinary.uploader.destroy(publicId);
          console.log(`Deleted from Cloudinary: ${publicId}`, result);
        } catch (err) {
          console.error(`Failed to delete ${publicId} from Cloudinary:`, err);
        }
      }
    }

    // ✅ Delete from MongoDB
    await bannerModel.findByIdAndDelete(req.params.id);

    return res.status(200).json({
      success: true,
      message: "Home banner and its images deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting banner:", error);
    res.status(500).json({
      message:
        "An internal server error occurred while deleting the banner.",
      error: error.message,
    });
  }
};
 

export const deleteAllHomeBanner = async (req, res) => {
  try {
    const { ids } = req.body;

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({
        error: true,
        success: false,
        message: "No banner IDs provided for deletion.",
      });
    }

    for (const id of ids) {
      const banner = await bannerModel.findById(id);
      if (!banner) continue; // skip missing slides

      const images = banner.images || [];
      for (const imgUrl of images) {
        try {
          const urlParts = imgUrl.split("/");
          const fileWithExt = urlParts[urlParts.length - 1]; // banner_1.jpg
          const folderName = urlParts[urlParts.length - 2]; // homeSlides
          const publicId = `${folderName}/${fileWithExt.split(".")[0]}`; // homeSlides/banner_1

          const response = await cloudinary.uploader.destroy(publicId);
          console.log(`Deleted ${publicId}:`, response.result);
        } catch (cloudErr) {
          console.warn("Cloudinary delete failed:", cloudErr.message);
        }
      }
    }

    await bannerModel.deleteMany({ _id: { $in: ids } });

    return res.status(200).json({
      success: true,
      message: "All home Banner and images deleted successfully.",
    });
  } catch (error) {
    console.error("Error deleteAllHomeBanner:", error);
    return res.status(500).json({
      success: false,
      message:
        "An internal server error occurred while deleting all home Banner.",
      error: error.message,
    });
  }
};
 
export const updateHomeBanner = async (req, res) => {
  try {
    const { images } = req.body;
    const updatedBanner = await bannerModel.findByIdAndUpdate(
      req.params.id,
      { images: imagesArray.length > 0 ? imagesArray : images },
      { new: true }
    );

    if (!updatedBanner) {
      return res.status(404).json({
        success: false,
        message: "Banner not found for update",
      });
    }

    imagesArray = [];
    return res.status(200).json({
      success: true,
      message: "Banner updated successfully",
      data: updatedBanner,
    });
  } catch (error) {
    console.error("Update Banner Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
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