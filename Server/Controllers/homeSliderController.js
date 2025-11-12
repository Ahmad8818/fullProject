// import homeSliderModel from '../Models/homeSliderModel.js';
// import { v2 as cloudinary } from 'cloudinary';
// import fs from 'fs'
// cloudinary.config({
//   cloud_name: process.env.CLOUDNAIRY_CONFIG_CLOUD_NAME,
//   api_key :process.env.CLOUDNAIRY_CONFIG_API_KEY,
//   api_secret :process.env.CLOUDNAIRY_CONFIG_API_SECRET,
//   secure:true

// })
// var imagesArray = [];


// export const uploadHomeSlideImages = async (req,res)=>{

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
// export const createHomeSlide = async (req,res)=>{
//   try {
// const {images } = req.body;

// let slider = new homeSliderModel({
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
// export const getHomeSlide = async (req,res) => {
//   try {
//     const slide = await homeSliderModel.find();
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
// export const getSlideById = async (req,res) => {
//   try {
//     const slide = await homeSliderModel.findById(req.params.id);
     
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
// export const deleteHomeSlide = async (req, res) => {
//   try {
//     const slide = await homeSliderModel.findById(req.params.id);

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

//     //  Delete subcategories
//     // const subCategories = await categoryModel.find({ parentId: req.params.id });
//     // for (const subCat of subCategories) {
//     //   const thirdSubCategories = await categoryModel.find({ parentId: subCat._id });

//     //   // Delete third-level subcategories
//     //   for (const thirdSubCat of thirdSubCategories) {
//     //     await categoryModel.findByIdAndDelete(thirdSubCat._id);
//     //   }

//     //   // Delete subcategory
//     //   await categoryModel.findByIdAndDelete(subCat._id);
//     // }

//     await homeSliderModel.findByIdAndDelete(req.params.id);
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
// export const deleteAllHomeSlide = async (req,res) => {
 
// const {ids} = req.body
// if(!ids || !Array.isArray(ids)){
//   return res.status(400).json({
//     error:true,
//     success:false,
//     message:"delete All ProductS ids not found"
//   })
  
// }
// for(let i = 0; i < ids?.length ; i++ ){
//   const slide =  await homeSliderModel.findById(ids[i])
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
// await homeSliderModel.deleteMany({ _id: {$in : ids}})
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
// export const updateHomeSlide = async (req,res) => {
//   try {
//       const { images} = req.body
//   const slide = await homeSliderModel.findByIdAndUpdate(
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








import homeSliderModel from "../Models/homeSliderModel.js";
import { v2 as cloudinary } from "cloudinary";
import streamifier from "streamifier"; // ✅ added
import multer from "multer"; // ✅ added

cloudinary.config({
  cloud_name: process.env.CLOUDNAIRY_CONFIG_CLOUD_NAME,
  api_key: process.env.CLOUDNAIRY_CONFIG_API_KEY,
  api_secret: process.env.CLOUDNAIRY_CONFIG_API_SECRET,
  secure: true,
});

var imagesArray = [];

// ✅ configure multer to keep file in memory (no filesystem)
// const storage = multer.memoryStorage();
// export const upload = multer({ storage });

// ✅ Fixed uploadHomeSlideImages for Vercel
// export const uploadHomeSlideImages = async (req, res) => {
//   try {
//     imagesArray = [];
//     const files = req.files;

//     if (!files || files.length === 0) {
//       return res.status(400).json({
//         error: true,
//         success: false,
//         message: "No image files found.",
//       });
//     }

//     const options = {
//       folder: "homeSlides",
//       use_filename: true,
//       unique_filename: false,
//       overwrite: false,
//     };

//     // Stream upload each file buffer to Cloudinary
//     const uploadPromises = files.map(
//       (file) =>
//         new Promise((resolve, reject) => {
//           const stream = cloudinary.uploader.upload_stream(options, (err, result) => {
//             if (err) reject(err);
//             else resolve(result.secure_url);
//           });
//           streamifier.createReadStream(file.buffer).pipe(stream);
//         })
//     );

//     const uploadedImages = await Promise.all(uploadPromises);

//     return res.status(200).json({
//       images: uploadedImages,
//       message: "Images uploaded successfully.",
//       success: true,
//       error: false,
//     });
//   } catch (error) {
//     console.error("Image upload error:", error);
//     return res.status(500).json({
//       message:
//         error.message ||
//         "An unexpected error occurred during uploadHomeSlideImages.",
//       error: true,
//       success: false,
//     });
//   }
// };
 

// ✅ Ensure Cloudinary config is properly loaded from environment
cloudinary.config({
  cloud_name: process.env.CLOUDNAIRY_CONFIG_CLOUD_NAME,
  api_key: process.env.CLOUDNAIRY_CONFIG_API_KEY,
  api_secret: process.env.CLOUDNAIRY_CONFIG_API_SECRET,
  secure: true,
});

// export const uploadHomeSlideImages = async (req, res) => {
//   try {
//     // ❌ No global imagesArray — each request keeps its own variable
//     const files = req.files;

//     if (!files || files.length === 0) {
//       return res.status(400).json({
//         success: false,
//         error: true,
//         message: "No image files found.",
//       });
//     }

//     const options = {
//       folder: "homeSlides",
//       use_filename: true,
//       unique_filename: true,
//       overwrite: false,
//     };

//     // ✅ Upload each image buffer to Cloudinary via stream
//     const uploadPromises = files.map(
//       (file) =>
//         new Promise((resolve, reject) => {
//           const uploadStream = cloudinary.uploader.upload_stream(
//             options,
//             (err, result) => {
//               if (err) return reject(err);
//               resolve(result.secure_url);
//             }
//           );
//           streamifier.createReadStream(file.buffer).pipe(uploadStream);
//         })
//     );

//     // ✅ Wait for all uploads
//     const uploadedImages = await Promise.all(uploadPromises);

//     return res.status(200).json({
//       success: true,
//       error: false,
//       images: uploadedImages,
//       message: "Images uploaded successfully.",
//     });
//   } catch (error) {
//     console.error("Image upload error:", error);
//     return res.status(500).json({
//       success: false,
//       error: true,
//       message:
//         error.message ||
//         "An unexpected error occurred during uploadHomeSlideImages.",
//     });
//   }
// };

// ✅ Rest of your APIs remain the same below
export const uploadHomeSlideImages = async (req, res) => {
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

export const createHomeSlide = async (req, res) => {
  try {
    const { images } = req.body;

    let slider = new homeSliderModel({ images: images });
    if (!slider) {
      return res.status(401).json({
        error: true,
        success: false,
        message: "HomeSlider not found",
      });
    }

    slider = await slider.save();
    imagesArray = [];
    return res.status(200).json({
      message: "Home Slider created",
      data: slider,
    });
  } catch (error) {
    console.error("createHomeSlide error:", error);
    return res.status(500).json({
      message:
        error.message ||
        "An unexpected error occurred during createHomeSlide.",
      error: true,
      success: false,
    });
  }
};

export const getHomeSlide = async (req, res) => {
  try {
    const slide = await homeSliderModel.find();
    if (!slide) {
      return res.status(404).json({
        message: "home Slide not found",
        error: true,
        success: false,
      });
    }

    return res.status(200).json({
      error: false,
      success: true,
      data: slide,
    });
  } catch (error) {
    console.error("getHomeSlide error:", error);
    return res.status(500).json({
      message:
        error.message ||
        "An unexpected error occurred during getHomeSlide.",
      error: true,
      success: false,
    });
  }
};

export const getSlideById = async (req, res) => {
  try {
    const slide = await homeSliderModel.findById(req.params.id);
    if (!slide) {
      return res.status(500).json({
        message: "the slide with the given id was not found",
        success: false,
        error: true,
      });
    }
    return res.status(200).json({
      message: "the slide with the given id found.",
      error: false,
      success: true,
      data: slide,
    });
  } catch (error) {
    return res.status(500).json({
      message:
        error.message ||
        "An unexpected error occurred during getSlideById.",
      error: true,
      success: false,
    });
  }
};

// export const removeImageFromCloudnairy = async (req, res) => {
//   try {
//     const imageUrl = req.query.img;
//     if (!imageUrl) {
//       return res.status(400).json({ message: "Image URL is missing." });
//     }

//     const urlParts = imageUrl.split("/");
//     const publicIdWithExtension = urlParts[urlParts.length - 1];
//     const publicId = publicIdWithExtension.split(".")[0];

//     const response = await cloudinary.uploader.destroy(publicId);

//     if (response.result === "ok") {
//       return res.status(200).json({
//         message: "Image successfully deleted from Cloudinary.",
//         result: response,
//       });
//     } else {
//       return res.status(404).json({
//         message: "Image not found on Cloudinary.",
//         result: response,
//       });
//     }
//   } catch (error) {
//     console.error("Error deleting image:", error);
//     return res.status(500).json({
//       message:
//         "An internal server error occurred while deleting the image.",
//       error: error.message,
//     });
//   }
// };

// export const deleteHomeSlide = async (req, res) => {
//   try {
//     const slide = await homeSliderModel.findById(req.params.id);

//     if (!slide) {
//       return res.status(404).json({
//         message: "slide not found",
//         success: false,
//       });
//     }

//     if (slide.images && slide.images.length > 0) {
//       for (const imgUrl of slide.images) {
//         const urlArr = imgUrl.split("/");
//         const image = urlArr[urlArr.length - 1];
//         const imageName = image.split(".")[0];
//         await cloudinary.uploader.destroy(imageName);
//       }
//     }

//     await homeSliderModel.findByIdAndDelete(req.params.id);
//     return res.status(200).json({
//       success: true,
//       message: "Home Slide deleted successfully",
//     });
//   } catch (error) {
//     console.error("Error deleting slide:", error);
//     res.status(500).json({
//       message:
//         "An internal server error occurred while deleting the slide.",
//       error: error.message,
//     });
//   }
// };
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


export const deleteHomeSlide = async (req, res) => {
  try {
    const slide = await homeSliderModel.findById(req.params.id);

    if (!slide) {
      return res.status(404).json({
        message: "Slide not found",
        success: false,
      });
    }

    // ✅ Delete images from Cloudinary safely (handles folder paths)
    if (slide.images && slide.images.length > 0) {
      for (const imgUrl of slide.images) {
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
    await homeSliderModel.findByIdAndDelete(req.params.id);

    return res.status(200).json({
      success: true,
      message: "Home Slide and its images deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting slide:", error);
    res.status(500).json({
      message:
        "An internal server error occurred while deleting the slide.",
      error: error.message,
    });
  }
};
// export const deleteAllHomeSlide = async (req, res) => {
//   const { ids } = req.body;
//   if (!ids || !Array.isArray(ids)) {
//     return res.status(400).json({
//       error: true,
//       success: false,
//       message: "delete All ProductS ids not found",
//     });
//   }

//   for (let i = 0; i < ids?.length; i++) {
//     const slide = await homeSliderModel.findById(ids[i]);
//     const images = slide.images || [];
//     for (const img of images) {
//       const urlArr = img.split("/");
//       const image = urlArr[urlArr.length - 1];
//       const imageName = image.split(".")[0];
//       if (imageName) await cloudinary.uploader.destroy(imageName);
//     }
//   }

//   try {
//     await homeSliderModel.deleteMany({ _id: { $in: ids } });
//     return res.status(200).json({
//       message: "All Home Slider Delete Successfully",
//       error: false,
//       success: true,
//     });
//   } catch (error) {
//     console.error("Error deleteAllHomeSlide:", error);
//     res.status(500).json({
//       message:
//         "An internal server error occurred while deleteAllHomeSlide.",
//       error: error.message,
//     });
//   }
// };
export const deleteAllHomeSlide = async (req, res) => {
  try {
    const { ids } = req.body;

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({
        error: true,
        success: false,
        message: "No slide IDs provided for deletion.",
      });
    }

    for (const id of ids) {
      const slide = await homeSliderModel.findById(id);
      if (!slide) continue; // skip missing slides

      const images = slide.images || [];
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

    await homeSliderModel.deleteMany({ _id: { $in: ids } });

    return res.status(200).json({
      success: true,
      message: "All home slides and images deleted successfully.",
    });
  } catch (error) {
    console.error("Error deleteAllHomeSlide:", error);
    return res.status(500).json({
      success: false,
      message:
        "An internal server error occurred while deleting all home slides.",
      error: error.message,
    });
  }
};
// export const updateHomeSlide = async (req, res) => {
//   try {
//     const { images } = req.body;
//     const slide = await homeSliderModel.findByIdAndUpdate(
//       req.params.id,
//       {
//         images: imagesArray.length > 0 ? imagesArray[0] : images,
//       },
//       { new: true }
//     );

//     if (!slide) {
//       return res.status(401).json({
//         message: "slide can't be Updated",
//         success: false,
//       });
//     }

//     imagesArray = [];
//     return res.status(200).json({
//       message: "slide can be Updated",
//       success: true,
//       data: slide,
//     });
//   } catch (error) {
//     console.error("Error updateHomeSlide:", error);
//     res.status(500).json({
//       message:
//         "An internal server error occurred while updating the slide.",
//       error: error.message,
//     });
//   }
// };
// export const updateHomeSlide = async (req, res) => {
//   try {
//     const { images } = req.body; // existing image URLs
//     const files = req.files || []; // new uploads

//     let newImageUrls = [];

//     // ✅ Upload new images to Cloudinary (if any)
//     if (files.length > 0) {
//       const uploadOptions = {
//         folder: "homeSlides",
//         use_filename: true,
//         unique_filename: false,
//         overwrite: false,
//       };

//       const uploadPromises = files.map(
//         (file) =>
//           new Promise((resolve, reject) => {
//             const uploadStream = cloudinary.uploader.upload_stream(
//               uploadOptions,
//               (err, result) => {
//                 if (err) reject(err);
//                 else resolve(result.secure_url);
//               }
//             );
//             streamifier.createReadStream(file.buffer).pipe(uploadStream);
//           })
//       );

//       newImageUrls = await Promise.all(uploadPromises);
//     }

//     // ✅ Merge existing + new images
//     const updatedImages = [...(images || []), ...newImageUrls];

//     // ✅ Update database record
//     const updatedSlide = await homeSliderModel.findByIdAndUpdate(
//       req.params.id,
//       { images: updatedImages },
//       { new: true }
//     );

//     if (!updatedSlide) {
//       return res.status(404).json({
//         message: "Slide not found or could not be updated.",
//         success: false,
//       });
//     }

//     return res.status(200).json({
//       message: "Slide updated successfully.",
//       success: true,
//       data: updatedSlide,
//     });
//   } catch (error) {
//     console.error("Error updateHomeSlide:", error);
//     return res.status(500).json({
//       message:
//         "An internal server error occurred while updating the home slide.",
//       error: error.message,
//       success: false,
//     });
//   }
// };
export const updateHomeSlide = async (req, res) => {
  try {
    const slideId = req.params.id;
    const files = req.files; // new uploaded files
    const { images: currentImages = [] } = req.body; // existing images sent from frontend

    // Validate slide exists
    const slide = await homeSliderModel.findById(slideId);
    if (!slide) {
      return res.status(404).json({
        success: false,
        message: "Slide not found",
      });
    }

    // Upload new images if any
    let uploadedImages = [];
    if (files && files.length > 0) {
      uploadedImages = await Promise.all(
        files.map(
          (file) =>
            new Promise((resolve, reject) => {
              const uploadStream = cloudinary.uploader.upload_stream(
                { use_filename: true, unique_filename: true, overwrite: false },
                (err, result) => {
                  if (err) return reject(err);
                  resolve(result.secure_url);
                }
              );
              streamifier.createReadStream(file.buffer).pipe(uploadStream);
            })
        )
      );
    }

    // Merge existing images with newly uploaded images
    const updatedImages = [...currentImages, ...uploadedImages];

    // Update the slide in database
    const updatedSlide = await homeSliderModel.findByIdAndUpdate(
      slideId,
      { images: updatedImages },
      { new: true }
    );

    return res.status(200).json({
      success: true,
      message: "Slide updated successfully",
      data: updatedSlide,
    });
  } catch (error) {
    console.error("Error updating Home Slide:", error);
    return res.status(500).json({
      success: false,
      error: true,
      message:
        error.message || "An internal server error occurred while updating the slide.",
    });
  }
};