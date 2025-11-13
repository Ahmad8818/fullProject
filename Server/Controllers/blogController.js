// import { v2 as cloudinary } from 'cloudinary';
// import { error } from "console";
// import fs from 'fs'
// import blogModel from '../Models/blogModel.js';
// cloudinary.config({
//   cloud_name: process.env.CLOUDNAIRY_CONFIG_CLOUD_NAME,
//   api_key :process.env.CLOUDNAIRY_CONFIG_API_KEY,
//   api_secret :process.env.CLOUDNAIRY_CONFIG_API_SECRET,
//   secure:true

// })
// var imagesArr = [];

// export const uploadBlogImages = async (req,res)=>{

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
// message: error.message || 'An unexpected error occurred during upload blog images  Verification.',
// error: true,
// success: false,
// });
// }
// }
// export const createBlog = async (req,res) => {
//     try {
//        const {description, images,  title
//           } = req.body
//        const product = new blogModel({
//         description,
//         images:images,
//         title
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
//         data:product
//     })

//     } catch (error) {
//         console.error("Error cteate Product:", error);
//     res.status(500).json({
//       message: "An internal server error occurred while create the Product.",
//       error: error.message,
//     });
//     }
// }
// //get all product
// export const getAllBlog = async (req,res) => {
//   try {
//     const page = parseInt(req.query.page) || 1;
//     const perPage = parseInt(req.query.perPage) ;
//     const totalPosts = await blogModel.countDocuments() ;
//     const totalPages = Math.ceil(totalPosts / perPage ) ;
// if(page> totalPages){
//   return res.status(400).json({
//     message:"page not foud ",
//     success:false
//   })
// }

//      const products = await blogModel.find()
//      .skip((page - 1)*perPage)
//      .limit(perPage)
//      .exec();
// if (!products){
//   return res.status(400).json({
//     message:"product not find ",
//     success:false,
//   })
// }
//  return res.status(200).json({
//     message:"product successfully find  ",
//     success:true,
//     data: products,
//     page:page,
//     totalPages:totalPages
//   })
//   } catch (error) {
//      console.error("Error get all Product:", error);
//     res.status(500).json({
//       message: "An internal server error occurred while get all Product.",
//       error: error.message,
//     });
//   }
// }
// export const deleteBlog = async (req,res) => {
//   try {
// const products = await blogModel.findById(req.params.id)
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
// const deleteProduct = await blogModel.findByIdAndDelete(req.params.id);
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
// //multiple Delete
// export const deleteAllBlog = async (req,res) => {
 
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
// await blogModel.deleteMany({ _id: {$in : ids}})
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

// // get Single Product
// export const getSingleBlog = async (req,res) => {
// try {
// const product = await blogModel.findById(req.params.id)
//   if (!product ){
//   return res.status(400).json({
//     message:"singleProduct not found ",
//     success:false,
//   })
// }
// return res.status(200).json({
//     message:"singleProduct  found ",
//     success:true,
//     data:product
//   })
// } catch (error) {
//    console.error("Error get in single Product:", error);
//     res.status(500).json({
//       message: "An internal server error occurred while get in Single Product.",
//       error: error.message,
//     });
// }
// }
// //remove image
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
// //updateProduct
// export const updateBlog = async (req,res) => {
//   try {
//      const {description, images, title } = req.body
//     const product = await blogModel.findByIdAndUpdate(
//       req.params.id,
//       {
//        description: description,
//         images:imagesArr.length>0 ? imagesArr[0]: images,
//        title:title,
//     },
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
//         data:product
//       })
//   } catch (error) {
//      console.error("Error get in update Product:", error);
//     res.status(500).json({
//       message: "An internal server error occurred while update Product.",
//       error: error.message,
//     });
//   }
// }



// Controllers/blogController.js
import { v2 as cloudinary } from "cloudinary";
import streamifier from "streamifier";
import blogModel from "../Models/blogModel.js";
import dotenv from "dotenv";

dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUDNAIRY_CONFIG_CLOUD_NAME,
  api_key: process.env.CLOUDNAIRY_CONFIG_API_KEY,
  api_secret: process.env.CLOUDNAIRY_CONFIG_API_SECRET,
  secure: true,
});

/**
 * Upload blog images (memory -> Cloudinary)
 * - Expects multer middleware to populate req.files (memory storage)
 * - Returns { images: [secure_url, ...] }
 */
// export const uploadBlogImages = async (req, res) => {
//   try {
//     const files = req.files;
//     if (!files || files.length === 0) {
//       return res.status(400).json({
//         error: true,
//         success: false,
//         message: "No files provided. Please upload at least one image.",
//       });
//     }

//     // stream each buffer to Cloudinary
//     const uploadPromises = files.map((file) => {
//       return new Promise((resolve, reject) => {
//         const uploadStream = cloudinary.uploader.upload_stream(
//           {
//             folder: "blogs", // change folder if you want
//             use_filename: true,
//             unique_filename: true,
//             overwrite: false,
//           },
//           (error, result) => {
//             if (error) return reject(error);
//             return resolve(result.secure_url);
//           }
//         );

//         streamifier.createReadStream(file.buffer).pipe(uploadStream);
//       });
//     });

//     const uploadedImages = await Promise.all(uploadPromises);

//     return res.status(200).json({
//       success: true,
//       error: false,
//       images: uploadedImages,
//       message: "Images uploaded successfully",
//     });
//   } catch (err) {
//     console.error("uploadBlogImages error:", err);
//     return res.status(500).json({
//       success: false,
//       error: true,
//       message: err.message || "Failed to upload images",
//     });
//   }
// };
export const uploadBlogImages = async (req, res) => {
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
      folder: "blogs",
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
/**
 * Create blog
 * - Client should send `images` array (URLs returned from uploadBlogImages) in the request body
 */
export const createBlog = async (req, res) => {
  try {
    const { description, images = [], title } = req.body;

    const blog = new blogModel({
      description,
      images,
      title,
    });

    const saved = await blog.save();

    return res.status(201).json({
      success: true,
      error: false,
      message: "Blog created successfully",
      data: saved,
    });
  } catch (err) {
    console.error("createBlog error:", err);
    return res.status(500).json({
      success: false,
      error: true,
      message: err.message || "Failed to create blog",
    });
  }
};

/**
 * Get all blogs (pagination)
 * query params: page (default 1), perPage (default 10)
 */
export const getAllBlog = async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const perPage = Math.max(1, parseInt(req.query.perPage) || 10);

    const totalPosts = await blogModel.countDocuments();
    const totalPages = Math.max(1, Math.ceil(totalPosts / perPage));

    if (page > totalPages) {
      return res.status(400).json({
        success: false,
        message: "Page not found",
      });
    }

    const blogs = await blogModel
      .find()
      .skip((page - 1) * perPage)
      .limit(perPage)
      .exec();

    return res.status(200).json({
      success: true,
      data: blogs,
      page,
      perPage,
      totalPages,
      totalPosts,
    });
  } catch (err) {
    console.error("getAllBlog error:", err);
    return res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

/**
 * Delete single blog + its Cloudinary images
 */
// export const deleteBlog = async (req, res) => {
//   try {
//     const blog = await blogModel.findById(req.params.id);
//     if (!blog) {
//       return res.status(404).json({
//         success: false,
//         message: "Blog not found",
//       });
//     }

//     // delete images from Cloudinary (if any)
//     if (Array.isArray(blog.images)) {
//       for (const imgUrl of blog.images) {
//         try {
//           const publicId = imgUrl.split("/").pop().split(".")[0];
//           await cloudinary.uploader.destroy(publicId);
//         } catch (e) {
//           // log and continue - don't block deletion if one image fails
//           console.warn("Cloudinary destroy warning:", e.message || e);
//         }
//       }
//     }

//     await blogModel.findByIdAndDelete(req.params.id);

//     return res.status(200).json({
//       success: true,
//       message: "Blog deleted successfully",
//     });
//   } catch (err) {
//     console.error("deleteBlog error:", err);
//     return res.status(500).json({
//       success: false,
//       error: err.message,
//     });
//   }
// };
// export const deleteBlog = async (req, res) => {
//   try {
//     const blog = await blogModel.findById(req.params.id);
//     if (!blog) {
//       return res.status(404).json({
//         success: false,
//         message: "Blog not found",
//       });
//     }

//     // Delete images from Cloudinary
//     if (Array.isArray(blog.images) && blog.images.length > 0) {
//       for (const imgUrl of blog.images) {
//         try {
//           // Extract public_id from the URL
//           // Handles folders automatically
//           const publicId = imgUrl
//             .split("/upload/")[1]    // get everything after 'upload/'
//             .split(".")[0];          // remove file extension
          
//           await cloudinary.uploader.destroy(publicId);
//         } catch (err) {
//           console.warn("Cloudinary destroy warning:", err.message || err);
//         }
//       }
//     }

//     // Delete blog document from MongoDB
//     await blogModel.findByIdAndDelete(req.params.id);

//     return res.status(200).json({
//       success: true,
//       message: "Blog deleted successfully",
//     });
//   } catch (err) {
//     console.error("deleteBlog error:", err);
//     return res.status(500).json({
//       success: false,
//       message: err.message || "Failed to delete blog",
//     });
//   }
// };
 export const deleteBlog = async (req, res) => {
  try {
    const banner = await blogModel.findById(req.params.id);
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
    await blogModel.findByIdAndDelete(req.params.id);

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
/**
 * Delete multiple blogs (body: { ids: [] })
 */
export const deleteAllBlog = async (req, res) => {
  try {
    const { ids } = req.body;
    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid or missing ids array",
      });
    }

    for (const id of ids) {
      const blog = await blogModel.findById(id);
      if (!blog) continue;

      if (Array.isArray(blog.images)) {
        for (const imgUrl of blog.images) {
          try {
            const publicId = imgUrl.split("/").pop().split(".")[0];
            await cloudinary.uploader.destroy(publicId);
          } catch (e) {
            console.warn("Cloudinary destroy warning:", e.message || e);
          }
        }
      }
    }

    await blogModel.deleteMany({ _id: { $in: ids } });

    return res.status(200).json({
      success: true,
      message: "Selected blogs deleted successfully",
    });
  } catch (err) {
    console.error("deleteAllBlog error:", err);
    return res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

/**
 * Get single blog
 */
export const getSingleBlog = async (req, res) => {
  try {
    const blog = await blogModel.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: blog,
    });
  } catch (err) {
    console.error("getSingleBlog error:", err);
    return res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

/**
 * Remove single image from Cloudinary (query param: ?img=<full_url>)
 */
// export const removeImageFromCloudnairy = async (req, res) => {
//   try {
//     const imageUrl = req.query.img;
//     if (!imageUrl) {
//       return res.status(400).json({ message: "Image URL is missing." });
//     }

//     const publicId = imageUrl.split("/").pop().split(".")[0];
//     const response = await cloudinary.uploader.destroy(publicId);

//     if (response.result === "ok" || response.result === "not_found") {
//       // not_found can be ok if it was already missing
//       return res.status(200).json({
//         success: true,
//         message: "Image deletion attempted",
//         result: response,
//       });
//     } else {
//       return res.status(500).json({
//         success: false,
//         message: "Cloudinary deletion returned unexpected result",
//         result: response,
//       });
//     }
//   } catch (err) {
//     console.error("removeImageFromCloudnairy error:", err);
//     return res.status(500).json({
//       success: false,
//       error: err.message,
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

/**
 * Update blog
 * - Client should send images[] (URLs) if updating images
 */
export const updateBlog = async (req, res) => {
  try {
    const { description, images = [], title } = req.body;

    const updated = await blogModel.findByIdAndUpdate(
      req.params.id,
      { description, images, title },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "Blog not found for update",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Blog updated successfully",
      data: updated,
    });
  } catch (err) {
    console.error("updateBlog error:", err);
    return res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};



