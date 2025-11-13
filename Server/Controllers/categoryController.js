// import categoryModel from "../Models/categoryModal.js";
// import { v2 as cloudinary } from 'cloudinary';
// import streamifier from "streamifier";

// import fs from 'fs'
// cloudinary.config({
//   cloud_name: process.env.CLOUDNAIRY_CONFIG_CLOUD_NAME,
//   api_key: process.env.CLOUDNAIRY_CONFIG_API_KEY,
//   api_secret: process.env.CLOUDNAIRY_CONFIG_API_SECRET,
//   secure:true

// })
// // image upload
// var imagesArray = [];


// export const uploadCategoryImages = async (req,res)=>{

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

// for(let i=0 ; i<image?.length; i++){

// const img = await cloudinary.uploader.upload(

// image[i].path,
// options,
// function(err,result){
// imagesArray.push(result.secure_url);
// fs.unlinkSync(`uploads/${image[i].filename}`); //req.files[i].filename
// }
// )};
// return res.status(200).json({

// images:imagesArray,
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

// //category upload
 
// export const createCategory = async (req,res)=>{
//   try {
// const {name, parentId, parentCatName } = req.body;

// let category = new categoryModel({
//     name:name,
//     images:imagesArray,
//     parentCatName: parentCatName,
//     parentId:parentId
// })
// if(!category){
//     return res.status(401).json({
//         error:true,
//         success:false,
//         message:"category  not found "
//     })
// }

// category = await category.save();
// imagesArray= [];
// return res.status(200).json({
//   message:"category created",
//   category:category
// });

//   } catch (error) {
//      console.error('images create category  :', error); 
       
//     return res.status(500).json({
//       message: error.message || 'An unexpected error occurred during  create category  Verification.',
//       error: true,
//       success: false,
//     }); 
//   }
// }
// //get all Category
// export const getCategory = async (req,res) => {
//   try {
//     const categories = await categoryModel.find();
//     const categoryMap = {};
//    categories.forEach((cat)=>{
// categoryMap[cat._id] = {...cat._doc, children:[]};
//    })
//    const rootCategories = [];
//     categories.forEach((cat)=>{
//       if(cat.parentId){
//         categoryMap[cat.parentId].children.push(categoryMap[cat._id]);
//       }else{
//         rootCategories.push(categoryMap[cat._id])
//       }
//     })
//     return res.status(200).json({
//       message:"upload success for rootCategpries",
//       error:false,
//       success:true,
//       data:rootCategories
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
// //get category Count
// export const getCategoryCount = async (req,res) => {
//   try {
//     const categoryCount = await categoryModel.countDocuments({parentId:undefined});
//  if (!categoryCount){
//   res.status(500).json({
//     success:false,
//     error:true
//   })
//  }else{
//   res.send({
//     categoryCount:categoryCount
//   })
//  }
//   } catch (error) {
//     console.error('get category Count  :', error); 
       
//     return res.status(500).json({
//       message: error.message || 'An unexpected error occurred during  get category Count  .',
//       error: true,
//       success: false,
//     }); 
//   }
// }
// //get Subcategory Count
// export const getSubCategoryCount = async (req,res) => {
//   try {
//     const categoryCount = await categoryModel.find()
//  if (!categoryCount){
//   res.status(500).json({
//     success:false,
//     error:true
//   })
//  }else{
//   const subCatList = [];
//   for(let cat of categoryCount){
//     if(cat.parentId !== undefined){
//       subCatList.push(cat);
//     }
//   }
//     res.send({
//     subCatList :subCatList.length
//   })
//  }
//   } catch (error) {
//     console.error('get Subcategory Count  :', error); 
       
//     return res.status(500).json({
//       message: error.message || 'An unexpected error occurred during  get Subcategory Count  .',
//       error: true,
//       success: false,
//     }); 
//   }
// }

// //get Single category
// export const getCatById = async (req,res) => {
//   try {
//     const category = await categoryModel.findById(req.params.id);
     
//  if (!category){
//   res.status(500).json({
//     message: " the Category with the given id was not found",
//     success:false,
//     error:true
//   })
//  }  
//   return res.status(200).json({
//       message:   'the Category with the given id  found  .',
//       error: false,
//       success: true,
//       data:category
//     }); 
//   } catch (error) {
   
//     return res.status(500).json({
//       message: error.message || 'An unexpected error occurred during  get category Count  .',
//       error: true,
//       success: false,
//     }); 
//   }
// }
// //remove image from cloudnairy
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

// //delete category and image from cloudnairy
// export const deleteCategory = async (req, res) => {
//   try {
//     const category = await categoryModel.findById(req.params.id);

//     if (!category) {
//       return res.status(404).json({
//         message: "Category not found",
//         success: false,
//       });
//     }

//     //  Delete category images (Cloudinary)
//     if (category.images && category.images.length > 0) {
//       for (const imgUrl of category.images) {
//         const urlArr = imgUrl.split("/");
//         const image = urlArr[urlArr.length - 1];
//         const imageName = image.split(".")[0];

//         await cloudinary.uploader.destroy(imageName);
//       }
//     }

//     //  Delete subcategories
//     const subCategories = await categoryModel.find({ parentId: req.params.id });
//     for (const subCat of subCategories) {
//       const thirdSubCategories = await categoryModel.find({ parentId: subCat._id });

//       // Delete third-level subcategories
//       for (const thirdSubCat of thirdSubCategories) {
//         await categoryModel.findByIdAndDelete(thirdSubCat._id);
//       }

//       // Delete subcategory
//       await categoryModel.findByIdAndDelete(subCat._id);
//     }

//     await categoryModel.findByIdAndDelete(req.params.id);

//     res.status(200).json({
//       success: true,
//       message: "Category and related subcategories deleted successfully",
//     });
//   } catch (error) {
//     console.error("Error deleting category:", error);
//     res.status(500).json({
//       message: "An internal server error occurred while deleting the category.",
//       error: error.message,
//     });
//   }
// };
// //update category
// export const updateCategory = async (req,res) => {
//   try {
//       const {name, images, parentId, parentCatName} = req.body
//   const category =await categoryModel.findByIdAndUpdate(
//     req.params.id,{
//       name:name,
//       images:imagesArray.length>0 ? imagesArray[0]: images,
//       parentId:parentId,
//       parentCatName:parentCatName
//     },
//     { new: true }
//   );
//   if(!category){
//     return res.status(401).json({
//     message:"category can't be Updated",
//     success:false
//     })
//   }
//   imagesArray = [];
//   return res.status(200).json({
//     message:"category can be Updated",
//     success:true,
//     category:category
//   })
// }catch (error) {
//     console.error("Error update category:", error);
//     res.status(500).json({
//       message: "An internal server error occurred while updating the category.",
//       error: error.message,
//     });
//   }
// }

 




import categoryModel from "../Models/categoryModal.js";
import { v2 as cloudinary } from 'cloudinary';
import streamifier from "streamifier";
import dotenv from "dotenv";

dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUDNAIRY_CONFIG_CLOUD_NAME,
  api_key: process.env.CLOUDNAIRY_CONFIG_API_KEY,
  api_secret: process.env.CLOUDNAIRY_CONFIG_API_SECRET,
  secure: true
});

/**
 * Upload category images (memory -> Cloudinary)
 * Requires multer memory storage middleware
 */
// export const uploadCategoryImages = async (req, res) => {
//   try {
//     const files = req.files;
//     if (!files || files.length === 0) {
//       return res.status(400).json({
//         error: true,
//         message: "No images found"
//       });
//     }

//     const uploadPromises = files.map(file => {
//       return new Promise((resolve, reject) => {
//         const uploadStream = cloudinary.uploader.upload_stream(
//           { folder: "categories", use_filename: true, unique_filename: false, overwrite: false },
//           (err, result) => {
//             if (err) return reject(err);
//             resolve(result.secure_url);
//           }
//         );
//         streamifier.createReadStream(file.buffer).pipe(uploadStream);
//       });
//     });

//     const uploadedImages = await Promise.all(uploadPromises);

//     return res.status(200).json({
//       success: true,
//       images: uploadedImages,
//       message: "Images uploaded successfully"
//     });
//   } catch (error) {
//     console.error("uploadCategoryImages error:", error);
//     return res.status(500).json({
//       success: false,
//       message: error.message || "Failed to upload images"
//     });
//   }
// };

/**
 * Create category
 * images[] must be provided in the request body (URLs from uploadCategoryImages)
 */
// export const createCategory = async (req, res) => {
//   try {
//     const { name, parentId, parentCatName, images = [] } = req.body;

//     const category = new categoryModel({
//       name,
//       images,
//       parentId,
//       parentCatName
//     });

//     const savedCategory = await category.save();

//     return res.status(201).json({
//       success: true,
//       category: savedCategory,
//       message: "Category created successfully"
//     });
//   } catch (error) {
//     console.error("createCategory error:", error);
//     return res.status(500).json({
//       success: false,
//       message: error.message || "Failed to create category"
//     });
//   }
// };

/**
 * Get all categories in tree structure
 */
export const getCategory = async (req, res) => {
  try {
    const categories = await categoryModel.find();

    const categoryMap = {};
    categories.forEach(cat => {
      categoryMap[cat._id] = { ...cat._doc, children: [] };
    });

    const rootCategories = [];
    categories.forEach(cat => {
      if (cat.parentId) {
        categoryMap[cat.parentId]?.children.push(categoryMap[cat._id]);
      } else {
        rootCategories.push(categoryMap[cat._id]);
      }
    });

    return res.status(200).json({
      success: true,
      data: rootCategories,
      message: "Categories fetched successfully"
    });
  } catch (error) {
    console.error("getCategory error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch categories"
    });
  }
};

/**
 * Get category count
 */
export const getCategoryCount = async (req, res) => {
  try {
    const count = await categoryModel.countDocuments({ parentId: undefined });
    return res.status(200).json({ categoryCount: count });
  } catch (error) {
    console.error("getCategoryCount error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to count categories"
    });
  }
};

/**
 * Get subcategory count
 */
export const getSubCategoryCount = async (req, res) => {
  try {
    const categories = await categoryModel.find({ parentId: { $ne: undefined } });
    return res.status(200).json({ subCatList: categories.length });
  } catch (error) {
    console.error("getSubCategoryCount error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to count subcategories"
    });
  }
};

/**
 * Get single category by ID
 */
export const getCatById = async (req, res) => {
  try {
    const category = await categoryModel.findById(req.params.id);
    if (!category) return res.status(404).json({ success: false, message: "Category not found" });

    return res.status(200).json({ success: true, data: category });
  } catch (error) {
    console.error("getCatById error:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * Remove image from Cloudinary
 */
// export const removeImageFromCloudnairy = async (req, res) => {
//   try {
//     const imageUrl = req.query.img;
//     if (!imageUrl) return res.status(400).json({ success: false, message: "Image URL missing" });

//     const publicId = imageUrl.split("/").pop().split(".")[0];
//     const response = await cloudinary.uploader.destroy(publicId);

//     return res.status(200).json({ success: true, message: "Image deleted", result: response });
//   } catch (error) {
//     console.error("removeImageFromCloudnairy error:", error);
//     return res.status(500).json({ success: false, message: error.message });
//   }
// };

/**
 * Delete category and related subcategories + images
 */
// export const deleteCategory = async (req, res) => {
//   try {
//     const category = await categoryModel.findById(req.params.id);
//     if (!category) return res.status(404).json({ success: false, message: "Category not found" });

//     // Delete images from Cloudinary
//     if (category.images?.length > 0) {
//       for (const img of category.images) {
//         const publicId = img.split("/").pop().split(".")[0];
//         await cloudinary.uploader.destroy(publicId);
//       }
//     }

//     // Delete subcategories (level 2 and 3)
//     const subCategories = await categoryModel.find({ parentId: req.params.id });
//     for (const subCat of subCategories) {
//       const thirdLevel = await categoryModel.find({ parentId: subCat._id });
//       for (const thirdCat of thirdLevel) {
//         await categoryModel.findByIdAndDelete(thirdCat._id);
//       }
//       await categoryModel.findByIdAndDelete(subCat._id);
//     }

//     await categoryModel.findByIdAndDelete(req.params.id);

//     return res.status(200).json({ success: true, message: "Category and subcategories deleted" });
//   } catch (error) {
//     console.error("deleteCategory error:", error);
//     return res.status(500).json({ success: false, message: error.message });
//   }
// };

/**
 * Update category
 * images[] should come from request body (URLs from uploadCategoryImages)
 */
// export const updateCategory = async (req, res) => {
//   try {
//     const { name, parentId, parentCatName, images = [] } = req.body;

//     const category = await categoryModel.findByIdAndUpdate(
//       req.params.id,
//       { name, parentId, parentCatName, images },
//       { new: true }
//     );

//     if (!category) return res.status(404).json({ success: false, message: "Category not found" });

//     return res.status(200).json({ success: true, message: "Category updated", category });
//   } catch (error) {
//     console.error("updateCategory error:", error);
//     return res.status(500).json({ success: false, message: error.message });
//   }
// };




 

// export const createCategory = async (req, res) => {
//   try {
//     const { name, parentId, parentCatName, images = [] } = req.body;

//     // 🧩 Basic validation
//     if (!name || name.trim() === "") {
//       return res.status(400).json({
//         success: false,
//         message: "Category name is required.",
//       });
//     }

//     // 🧠 Prevent duplicate category names (optional)
//     const existing = await categoryModel.findOne({ name: name.trim() });
//     if (existing) {
//       return res.status(400).json({
//         success: false,
//         message: "A category with this name already exists.",
//       });
//     }

//     // 🏞️ Validate image array (if coming from Cloudinary URLs)
//     const validImages = Array.isArray(images)
//       ? images.filter((img) => typeof img === "string" && img.startsWith("http"))
//       : [];

//     // 🆕 Create and save category
//     const category = new categoryModel({
//       name: name.trim(),
//       images: validImages,
//       parentId: parentId || null,
//       parentCatName: parentCatName || null,
//     });

//     const savedCategory = await category.save();

//     return res.status(201).json({
//       success: true,
//       category: savedCategory,
//       message: "Category created successfully.",
//     });
//   } catch (error) {
//     console.error("❌ createCategory error:", error);

//     return res.status(500).json({
//       success: false,
//       message:
//         error.message || "An unexpected error occurred while creating category.",
//     });
//   }
// };


// export const uploadCategoryImages = async (req, res) => {
//   try {
//     const files = req.files;

//     if (!files || files.length === 0) {
//       return res.status(400).json({
//         success: false,
//         error: true,
//         message: "No image files found.",
//       });
//     }

//     const uploadOptions = {
//       folder: "categoryImages",
//       use_filename: true,
//       unique_filename: true, // ensures each image gets a unique name
//       overwrite: false,
//     };

//     // ✅ Local variable for this request only
//     const uploadedImages = await Promise.all(
//       files.map(
//         (file) =>
//           new Promise((resolve, reject) => {
//             const uploadStream = cloudinary.uploader.upload_stream(
//               uploadOptions,
//               (err, result) => {
//                 if (err) return reject(err);
//                 resolve(result.secure_url);
//               }
//             );
//             streamifier.createReadStream(file.buffer).pipe(uploadStream);
//           })
//       )
//     );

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
//         "An unexpected error occurred during uploadCategoryImages.",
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

  
// export const updateCategory = async (req, res) => {
//   try {
//     const { name, parentId, parentCatName } = req.body;
//     const files = req.files || [];

//     // ✅ Upload new images if any are provided
//     let uploadedImages = [];

//     if (files.length > 0) {
//       const uploadOptions = {
//         folder: "categories", // 👈 Folder created automatically if not exists
//         use_filename: true,
//         unique_filename: true,
//         overwrite: false,
//       };

//       const uploadPromises = files.map(
//         (file) =>
//           new Promise((resolve, reject) => {
//             const uploadStream = cloudinary.uploader.upload_stream(
//               uploadOptions,
//               (err, result) => {
//                 if (err) return reject(err);
//                 resolve(result.secure_url);
//               }
//             );
//             streamifier.createReadStream(file.buffer).pipe(uploadStream);
//           })
//       );

//       uploadedImages = await Promise.all(uploadPromises);
//     }

//     // ✅ Update Category document
//     const updateData = {
//       name,
//       parentId,
//       parentCatName,
//     };

//     if (uploadedImages.length > 0) {
//       updateData.images = uploadedImages;
//     }

//     const updatedCategory = await categoryModel.findByIdAndUpdate(
//       req.params.id,
//       updateData,
//       { new: true }
//     );

//     if (!updatedCategory) {
//       return res
//         .status(404)
//         .json({ success: false, message: "Category not found" });
//     }

//     return res.status(200).json({
//       success: true,
//       message: "Category updated successfully.",
//       category: updatedCategory,
//     });
//   } catch (error) {
//     console.error("updateCategory error:", error);
//     return res.status(500).json({
//       success: false,
//       message:
//         error.message ||
//         "An unexpected error occurred during category update.",
//     });
//   }
// };

export const deleteCategory = async (req, res) => {
  try {
    const categoryId = req.params.id;
    const category = await categoryModel.findById(categoryId);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    // ✅ Helper: safely delete Cloudinary images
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

    //   Delete all nested subcategories (level 2 and 3)
    const subCategories = await categoryModel.find({ parentId: categoryId });

    for (const subCat of subCategories) {
      const thirdLevel = await categoryModel.find({ parentId: subCat._id });

      // Delete 3rd level images + document
      for (const thirdCat of thirdLevel) {
        if (thirdCat.images?.length > 0) {
          await deleteCloudinaryImages(thirdCat.images);
        }
        await categoryModel.findByIdAndDelete(thirdCat._id);
      }

      // Delete 2nd level images + document
      if (subCat.images?.length > 0) {
        await deleteCloudinaryImages(subCat.images);
      }
      await categoryModel.findByIdAndDelete(subCat._id);
    }

    // ✅ Delete main category images
    if (category.images?.length > 0) {
      await deleteCloudinaryImages(category.images);
    }

    // ✅ Delete main category document
    await categoryModel.findByIdAndDelete(categoryId);

    return res.status(200).json({
      success: true,
      message: "Category and all nested subcategories deleted successfully.",
    });
  } catch (error) {
    console.error("deleteCategory error:", error);
    return res.status(500).json({
      success: false,
      message:
        error.message ||
        "An unexpected error occurred while deleting the category.",
    });
  }
};

// export const getCategory = async (req, res) => {
//   try {
//     // ✅ Fetch all categories, sorted alphabetically
//     const categories = await categoryModel.find().sort({ name: 1 }).lean();

//     if (!categories || categories.length === 0) {
//       return res.status(200).json({
//         success: true,
//         data: { tree: [], flat: [] },
//         message: "No categories found",
//       });
//     }

//     // ✅ Build category map
//     const categoryMap = {};
//     for (const cat of categories) {
//       categoryMap[cat._id] = { ...cat, children: [] };
//     }

//     // ✅ Build nested tree
//     const rootCategories = [];
//     for (const cat of categories) {
//       if (cat.parentId) {
//         const parent = categoryMap[cat.parentId];
//         if (parent) {
//           parent.children.push(categoryMap[cat._id]);
//         }
//       } else {
//         rootCategories.push(categoryMap[cat._id]);
//       }
//     }

//     // ✅ Build flat array (with parent info)
//     const flatList = categories.map((cat) => ({
//       _id: cat._id,
//       name: cat.name,
//       parentId: cat.parentId || null,
//       parentCatName: cat.parentCatName || null,
//       level: cat.parentId ? (categoryMap[cat.parentId]?.parentId ? 3 : 2) : 1,
//       images: cat.images || [],
//       createdAt: cat.createdAt,
//       updatedAt: cat.updatedAt,
//     }));

//     return res.status(200).json({
//       success: true,
//       data: {
//         tree: rootCategories, // 🌳 Nested structure
//         flat: flatList,       // 📄 Flat structure
//       },
//       message: "Categories fetched successfully",
//     });
//   } catch (error) {
//     console.error("getCategory error:", error);
//     return res.status(500).json({
//       success: false,
//       message:
//         error.message ||
//         "An unexpected error occurred while fetching categories.",
//     });
//   }
// };
// export const getCatById = async (req, res) => {
//   try {
//     const { id } = req.params;

//     // ✅ Validate ID format
//     if (!id || id.length !== 24) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid category ID format",
//       });
//     }

//     // ✅ Fetch category
//     const category = await categoryModel.findById(id).lean();

//     if (!category) {
//       return res.status(404).json({
//         success: false,
//         message: "Category not found",
//       });
//     }

//     // ✅ Optional: include subcategories if needed
//     const subCategories = await categoryModel.find({ parentId: id }).lean();

//     return res.status(200).json({
//       success: true,
//       data: {
//         ...category,
//         subCategories: subCategories || [],
//       },
//       message: "Category fetched successfully",
//     });
//   } catch (error) {
//     console.error("getCatById error:", error);
//     return res.status(500).json({
//       success: false,
//       message: error.message || "Failed to fetch category",
//     });
//   }
// };
export const uploadCategoryImages = async (req, res) => {
  try {
    const files = req.files;

    // ❌ No files uploaded
    if (!files || files.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No images found",
      });
    }

    // ⚙️ Upload options
    const uploadOptions = {
      folder: "categories",
      use_filename: true,
      unique_filename: true, // keep filenames if needed
      overwrite: false,
    };

    // ✅ Upload all images concurrently
    const uploadedImages = await Promise.all(
      files.map(
        (file) =>
          new Promise((resolve, reject) => {
            const uploadStream = cloudinary.uploader.upload_stream(
              uploadOptions,
              (err, result) => {
                if (err) return reject(err);
                resolve(result.secure_url); // return Cloudinary URL
              }
            );
            streamifier.createReadStream(file.buffer).pipe(uploadStream);
          })
      )
    );

    return res.status(200).json({
      success: true,
      images: uploadedImages,
      message: "Images uploaded successfully",
    });
  } catch (error) {
    console.error("uploadCategoryImages error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to upload images",
    });
  }
};

export const createCategory = async (req, res) => {
  try {
    const { name, parentId, parentCatName, images = [] } = req.body;

    // ❌ Basic validation
    if (!name || name.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Category name is required",
      });
    }

    // ⚠️ Optional: prevent duplicates
    const existing = await categoryModel.findOne({ name: name.trim() });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: "Category with this name already exists",
      });
    }

    // ✅ Ensure valid image URLs
    const validImages = Array.isArray(images)
      ? images.filter((img) => typeof img === "string" && img.startsWith("http"))
      : [];

    // 🆕 Create and save category
    const category = new categoryModel({
      name: name.trim(),
      images: validImages,
      parentId: parentId || null,
      parentCatName: parentCatName || null,
    });

    const savedCategory = await category.save();

    return res.status(201).json({
      success: true,
      category: savedCategory,
      message: "Category created successfully",
    });
  } catch (error) {
    console.error("createCategory error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to create category",
    });
  }
};

export const updateCategory = async (req, res) => {
  try {
    const { name, parentId, parentCatName } = req.body;
    const files = req.files || [];

    // Fetch current category first
    const category = await categoryModel.findById(req.params.id);
    if (!category)
      return res.status(404).json({ success: false, message: "Category not found" });

    // Upload new images if provided
    let uploadedImages = [];
    if (files.length > 0) {
      const uploadOptions = {
        folder: "categories",
        use_filename: true,
        unique_filename: true,
        overwrite: false,
      };

      uploadedImages = await Promise.all(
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
    }

    // Merge old images with new ones
    const images = [...(category.images || []), ...uploadedImages];

    // Update category
    category.name = name || category.name;
    category.parentId = parentId || null;
    category.parentCatName = parentCatName || null;
    category.images = images;

    const updatedCategory = await category.save();

    return res.status(200).json({
      success: true,
      message: "Category updated successfully.",
      category: updatedCategory,
    });
  } catch (error) {
    console.error("updateCategory error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "An unexpected error occurred during category update.",
    });
  }
};
