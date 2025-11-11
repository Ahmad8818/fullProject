import categoryModel from "../Models/categoryModal.js";
import { v2 as cloudinary } from 'cloudinary';
import streamifier from "streamifier";

import fs from 'fs'
cloudinary.config({
  cloud_name: process.env.CLOUDNAIRY_CONFIG_CLOUD_NAME,
  api_key: process.env.CLOUDNAIRY_CONFIG_API_KEY,
  api_secret: process.env.CLOUDNAIRY_CONFIG_API_SECRET,
  secure:true

})
// image upload
var imagesArray = [];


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
//category upload




 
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
//get all Category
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
//get category Count
export const getCategoryCount = async (req,res) => {
  try {
    const categoryCount = await categoryModel.countDocuments({parentId:undefined});
 if (!categoryCount){
  res.status(500).json({
    success:false,
    error:true
  })
 }else{
  res.send({
    categoryCount:categoryCount
  })
 }
  } catch (error) {
    console.error('get category Count  :', error); 
       
    return res.status(500).json({
      message: error.message || 'An unexpected error occurred during  get category Count  .',
      error: true,
      success: false,
    }); 
  }
}
//get Subcategory Count
export const getSubCategoryCount = async (req,res) => {
  try {
    const categoryCount = await categoryModel.find()
 if (!categoryCount){
  res.status(500).json({
    success:false,
    error:true
  })
 }else{
  const subCatList = [];
  for(let cat of categoryCount){
    if(cat.parentId !== undefined){
      subCatList.push(cat);
    }
  }
    res.send({
    subCatList :subCatList.length
  })
 }
  } catch (error) {
    console.error('get Subcategory Count  :', error); 
       
    return res.status(500).json({
      message: error.message || 'An unexpected error occurred during  get Subcategory Count  .',
      error: true,
      success: false,
    }); 
  }
}

//get Single category
export const getCatById = async (req,res) => {
  try {
    const category = await categoryModel.findById(req.params.id);
     
 if (!category){
  res.status(500).json({
    message: " the Category with the given id was not found",
    success:false,
    error:true
  })
 }  
  return res.status(200).json({
      message:   'the Category with the given id  found  .',
      error: false,
      success: true,
      data:category
    }); 
  } catch (error) {
   
    return res.status(500).json({
      message: error.message || 'An unexpected error occurred during  get category Count  .',
      error: true,
      success: false,
    }); 
  }
}
//remove image from cloudnairy
export const removeImageFromCloudnairy = async (req, res) => {
  try {
    const imageUrl = req.query.img;

    // Check if imageUrl is provided
    if (!imageUrl) {
      return res.status(400).json({ message: "Image URL is missing." });
    }

    // Extract the image public ID from the URL
    // The public ID is the last part of the URL before the file extension
    const urlParts = imageUrl.split('/');
    const publicIdWithExtension = urlParts[urlParts.length - 1];
    const publicId = publicIdWithExtension.split('.')[0];
    
    // Use the public ID to delete the image from Cloudinary
    const response = await cloudinary.uploader.destroy(publicId);

    if (response.result === 'ok') {
      return res.status(200).json({
        message: 'Image successfully deleted from Cloudinary.',
        result: response,
      });
    } else {
      return res.status(404).json({
        message: 'Image not found on Cloudinary.',
        result: response,
      });
    }

  } catch (error) {
    console.error('Error deleting image from Cloudinary:', error);
    return res.status(500).json({
      message: 'An internal server error occurred while deleting the image.',
      error: error.message,
    });
  }
};

//delete category and image from cloudnairy
export const deleteCategory = async (req, res) => {
  try {
    const category = await categoryModel.findById(req.params.id);

    if (!category) {
      return res.status(404).json({
        message: "Category not found",
        success: false,
      });
    }

    //  Delete category images (Cloudinary)
    if (category.images && category.images.length > 0) {
      for (const imgUrl of category.images) {
        const urlArr = imgUrl.split("/");
        const image = urlArr[urlArr.length - 1];
        const imageName = image.split(".")[0];

        await cloudinary.uploader.destroy(imageName);
      }
    }

    //  Delete subcategories
    const subCategories = await categoryModel.find({ parentId: req.params.id });
    for (const subCat of subCategories) {
      const thirdSubCategories = await categoryModel.find({ parentId: subCat._id });

      // Delete third-level subcategories
      for (const thirdSubCat of thirdSubCategories) {
        await categoryModel.findByIdAndDelete(thirdSubCat._id);
      }

      // Delete subcategory
      await categoryModel.findByIdAndDelete(subCat._id);
    }

    await categoryModel.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Category and related subcategories deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting category:", error);
    res.status(500).json({
      message: "An internal server error occurred while deleting the category.",
      error: error.message,
    });
  }
};
//update category
export const updateCategory = async (req,res) => {
  try {
      const {name, images, parentId, parentCatName} = req.body
  const category =await categoryModel.findByIdAndUpdate(
    req.params.id,{
      name:name,
      images:imagesArray.length>0 ? imagesArray[0]: images,
      parentId:parentId,
      parentCatName:parentCatName
    },
    { new: true }
  );
  if(!category){
    return res.status(401).json({
    message:"category can't be Updated",
    success:false
    })
  }
  imagesArray = [];
  return res.status(200).json({
    message:"category can be Updated",
    success:true,
    category:category
  })
}catch (error) {
    console.error("Error update category:", error);
    res.status(500).json({
      message: "An internal server error occurred while updating the category.",
      error: error.message,
    });
  }
}

// text Api
export const createCategory = async (req, res) => {
  try {
    const { name, parentId, parentCatName, images } = req.body;

    if (!name || name.trim() === '') {
      return res.status(400).json({
        success: false,
        error: true,
        message: 'Category name is required',
      });
    }

    if (!images || images.length === 0) {
      return res.status(400).json({
        success: false,
        error: true,
        message: 'Images are required',
      });
    }

    const category = new categoryModel({
      name,
      parentId: parentId || null,
      parentCatName: parentCatName || null,
      images, // array of { url, public_id }
    });

    await category.save();

    return res.status(200).json({
      success: true,
      error: false,
      message: 'Category created successfully',
      category,
    });
  } catch (error) {
    console.error('Create category error:', error);
    return res.status(500).json({
      success: false,
      error: true,
      message: error.message || 'An unexpected error occurred during category creation',
    });
  }
};


export const uploadCategoryImages = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        error: true,
        message: 'No images found',
      });
    }

    const imagesArray = [];

    for (const file of req.files) {
      const result = await new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          {
            folder: 'categories',
            use_filename: true,
            unique_filename: false,
            overwrite: false,
          },
          (error, result) => {
            if (error) return reject(error);
            resolve(result);
          }
        );
        streamifier.createReadStream(file.buffer).pipe(uploadStream);
      });

      imagesArray.push({
        url: result.secure_url,
        public_id: result.public_id,
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Images uploaded successfully',
      images: imagesArray,
    });
  } catch (error) {
    console.error('Image upload error:', error);
    return res.status(500).json({
      success: false,
      error: true,
      message: error.message || 'An unexpected error occurred during upload',
    });
  }
};

export const removeImageFromCloudinary = async (req, res) => {
  try {
    const imageUrl = req.query.img;

    if (!imageUrl) {
      return res.status(400).json({ message: 'Image URL is missing.' });
    }

    // Extract public_id from URL
    const publicId = imageUrl.split('/').slice(-1)[0].split('.')[0];

    const response = await cloudinary.uploader.destroy(publicId);

    if (response.result === 'ok') {
      return res.status(200).json({
        message: 'Image successfully deleted from Cloudinary.',
        result: response,
      });
    } else {
      return res.status(404).json({
        message: 'Image not found on Cloudinary.',
        result: response,
      });
    }
  } catch (error) {
    console.error('Error deleting image from Cloudinary:', error);
    return res.status(500).json({
      message: 'An internal server error occurred while deleting the image.',
      error: error.message,
    });
  }
};

export const getCategory = async (req, res) => {
  try {
    const categories = await categoryModel.find().lean(); // use lean() for plain JS objects

    // Map categories by _id for easy parent-child linking
    const categoryMap = {};
    categories.forEach((cat) => {
      categoryMap[cat._id] = { ...cat, children: [] };
    });

    const rootCategories = [];

    categories.forEach((cat) => {
      if (cat.parentId) {
        // If category has parent, push into parent's children
        if (categoryMap[cat.parentId]) {
          categoryMap[cat.parentId].children.push(categoryMap[cat._id]);
        }
      } else {
        // Root category
        rootCategories.push(categoryMap[cat._id]);
      }
    });

    return res.status(200).json({
      success: true,
      error: false,
      message: "Categories fetched successfully",
      data: rootCategories,
    });
  } catch (error) {
    console.error("Get category error:", error);
    return res.status(500).json({
      success: false,
      error: true,
      message: error.message || "An unexpected error occurred while fetching categories",
    });
  }
};






