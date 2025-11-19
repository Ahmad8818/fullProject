import { v2 as cloudinary } from "cloudinary";
import streamifier from "streamifier";
import dotenv from "dotenv";
import logoModel from "../Models/logoModel.js";

dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUDNAIRY_CONFIG_CLOUD_NAME,
  api_key: process.env.CLOUDNAIRY_CONFIG_API_KEY,
  api_secret: process.env.CLOUDNAIRY_CONFIG_API_SECRET,
  secure: true,
});


export const uploadlogoImages = async (req, res) => {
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
      folder: "logo",
      use_filename: true,
      unique_filename: true, // ensures each image gets a unique name
      overwrite: false,
    };

    //   Local variable for this request only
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
        "An unexpected error occurred during uploadLogo.",
    });
  }
};
 
export const createlogo = async (req, res) => {
  try {
    const {   images = []   } = req.body;

    const logo = new logoModel({
      images,
    });

    const saved = await logo.save();

    return res.status(201).json({
      success: true,
      error: false,
      message: "logo created successfully",
      data: saved,
    });
  } catch (err) {
    console.error("createBlog error:", err);
    return res.status(500).json({
      success: false,
      error: true,
      message: err.message || "Failed to create logo",
    });
  }
};
export const getSingleLogo = async (req, res) => {
  try {
    const logo = await logoModel.findById(req.params.id);
    if (!logo) {
      return res.status(404).json({
        success: false,
        message: "logo not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: logo,
    });
  } catch (err) {
    console.error("getSinglelogo error:", err);
    return res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};
export const getAllLogo = async (req, res) => {
  try {
    const slide = await logoModel.find();
    if (!logo) {
      return res.status(404).json({
        message: "logoe not found",
        error: true,
        success: false,
      });
    }

    return res.status(200).json({
      error: false,
      success: true,
      data: logo,
    });
  } catch (error) {
    console.error("getAllLogo error:", error);
    return res.status(500).json({
      message:
        error.message ||
        "An unexpected error occurred during getAllLogo.",
      error: true,
      success: false,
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

     
    const urlParts = imageUrl.split("/");

    const fileWithExt = urlParts[urlParts.length - 1];  
    const folderName = urlParts[urlParts.length - 2];  

     
    const publicId = `${folderName}/${fileWithExt.split(".")[0]}`;  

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
export const updateLogo = async (req, res) => {
  try {
    const {   images = [],  } = req.body;

    const updated = await logoModel.findByIdAndUpdate(
      req.params.id,
      {  images,   },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "logo not found for update",
      });
    }

    return res.status(200).json({
      success: true,
      message: "logo updated successfully",
      data: updated,
    });
  } catch (err) {
    console.error("updatelogo error:", err);
    return res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};
export const deleteLogo = async (req, res) => {
  try {
    const logo = await logoModel.findById(req.params.id);
    if (!logo) {
      return res.status(404).json({
        success: false,
        message: "logo not found",
      });
    }


     
    if (logo.images && logo.images.length > 0) {
      for (const imgUrl of logo.images) {
        
        const urlParts = imgUrl.split("/");
        const fileWithExtension = urlParts[urlParts.length - 1];  
        const folderName = urlParts[urlParts.length - 2];  

        const publicId = `${folderName}/${fileWithExtension.split(".")[0]}`;  

        try {
          const result = await cloudinary.uploader.destroy(publicId);
          console.log(`Deleted from Cloudinary: ${publicId}`, result);
        } catch (err) {
          console.error(`Failed to delete ${publicId} from Cloudinary:`, err);
        }
      }
    }

    //   Delete from MongoDB
    await logoModel.findByIdAndDelete(req.params.id);

    return res.status(200).json({
      success: true,
      message: "logo and its images deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting logo:", error);
    res.status(500).json({
      message:
        "An internal server error occurred while deleting the logo.",
      error: error.message,
    });
  }
};