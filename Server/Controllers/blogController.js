import { v2 as cloudinary } from 'cloudinary';
import { error } from "console";
import fs from 'fs'
import blogModel from '../Models/blogModel.js';
cloudinary.config({
  cloud_name: process.env.CLOUDNAIRY_CONFIG_CLOUD_NAME,
  api_key :process.env.CLOUDNAIRY_CONFIG_API_KEY,
  api_secret :process.env.CLOUDNAIRY_CONFIG_API_SECRET,
  secure:true

})
var imagesArr = [];

export const uploadBlogImages = async (req,res)=>{

try {
//uploadimages
imagesArr = [];
const image = req.files;
if (!image){
  return res.status(401).json({
    error:true,
    message :"image is not find"
  })
}
const options ={

use_filename:true,
unique_filename:false,
overwrite:false,

};


const uploadPromises = image.map(async (img) => {
      const result = await cloudinary.uploader.upload(img.path, options);
      fs.unlinkSync(`uploads/${img.filename}`); // delete local file
      return result.secure_url;
    });

  const uploadedImages =  await Promise.all(uploadPromises);

return res.status(200).json({
images:uploadedImages,

// images:imagesArr,
message : "images upload successfully",

});

} catch (error) {
console.error('image not upload :', error);
return res.status(500).json({
message: error.message || 'An unexpected error occurred during upload blog images  Verification.',
error: true,
success: false,
});
}
}
export const createBlog = async (req,res) => {
    try {
       const {description, images,  title
          } = req.body
       const product = new blogModel({
        description,
        images:images,
        title
       })
        await product.save();
       if(!product){
       return res.status(400).json({
            message:"product is not found",
            error:true
        })
       }
       imagesArr= [];
      res.status(200).json({
        message:"product Successfully created",
        error:false,
        data:product
    })

    } catch (error) {
        console.error("Error cteate Product:", error);
    res.status(500).json({
      message: "An internal server error occurred while create the Product.",
      error: error.message,
    });
    }
}
//get all product
export const getAllBlog = async (req,res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const perPage = parseInt(req.query.perPage) ;
    const totalPosts = await blogModel.countDocuments() ;
    const totalPages = Math.ceil(totalPosts / perPage ) ;
if(page> totalPages){
  return res.status(400).json({
    message:"page not foud ",
    success:false
  })
}

     const products = await blogModel.find()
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
    data: products,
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
export const deleteBlog = async (req,res) => {
  try {
const products = await blogModel.findById(req.params.id)
const images = products.images  

if (!products ){
  return res.status(400).json({
    message:"product not find to delete ",
    success:false,
  })
}
let img="";
for (img of images){
  const imgUrl = img;
  const urlArr = imgUrl.split("/");
  const image = urlArr[urlArr.length - 1];
  const imageName = image.split(".")[0];
  if(imageName){
    cloudinary.uploader.destroy(imageName, (err, result)=>{

    })
  }
}
const deleteProduct = await blogModel.findByIdAndDelete(req.params.id);
if(!deleteProduct){
  return res.status(404).json({
    message:"product not deleted",
    error:true,

  })
}
return res.status(200).json({
    message:"product  deleted",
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
//multiple Delete
export const deleteAllBlog = async (req,res) => {
 
const {ids} = req.body
if(!ids || !Array.isArray(ids)){
  return res.status(400).json({
    error:true,
    success:false,
    message:"delete All ProductS ids not found"
  })
  
}
for(let i = 0; i < ids?.length ; i++ ){
  const product =  await productModel.findById(ids[i])
  const images = product.images;
let img = "" ;
for (img of images){
  const imgUrl = img;
  const urlArr = imgUrl.split("/");
  const image = urlArr[urlArr.length - 1];
  const imageName = image.split(".")[0];
  if(imageName){
    cloudinary.uploader.destroy(imageName, (err, result)=>{

    })
  }
}
}
 try {
await blogModel.deleteMany({ _id: {$in : ids}})
return res.status(200).json({
  message :"All Product Delete Successfully",
  error:false,
  success:true
})

} catch (error) {
     console.error("Error get in delete Product:", error);
    res.status(500).json({
      message: "An internal server error occurred while delete All Product.",
      error: error.message,
    });
  }
}

// get Single Product
export const getSingleBlog = async (req,res) => {
try {
const product = await blogModel.findById(req.params.id)
  if (!product ){
  return res.status(400).json({
    message:"singleProduct not found ",
    success:false,
  })
}
return res.status(200).json({
    message:"singleProduct  found ",
    success:true,
    data:product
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
//updateProduct
export const updateBlog = async (req,res) => {
  try {
     const {description, images, title } = req.body
    const product = await blogModel.findByIdAndUpdate(
      req.params.id,
      {
       description: description,
        images:imagesArr.length>0 ? imagesArr[0]: images,
       title:title,
    },
      {new: true}
    )
    if(!product){
      return res.status(400).json({
        message:"product update faied",
        error:true
      })
    }
     imagesArr = [];

     return res.status(200).json({
        message:"product updated",
        error:false,
        success:true,
        data:product
      })
  } catch (error) {
     console.error("Error get in update Product:", error);
    res.status(500).json({
      message: "An internal server error occurred while update Product.",
      error: error.message,
    });
  }
}

