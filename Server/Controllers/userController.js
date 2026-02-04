

import userModel from '../Models/userModel.js';
import bcryptjs from 'bcryptjs';
import jwt from 'jsonwebtoken';
import sendEmailFun from '../config/sendEmail.js';
import verificationEmail from '../Utils/verifyEmailTemplate.js';
import genrateAccessToken from '../Utils/genrateAccessToken.js';
import genrateRefreshToken from '../Utils/genrateRefreshToken.js';
import { v2 as cloudinary } from 'cloudinary';
import streamifier from "streamifier";
import fs from 'fs'
import { error } from 'console';
import reviewModel from '../Models/reviewModel.js';
import productModel from '../Models/productModel.js';
cloudinary.config({
  cloud_name: process.env.CLOUDNAIRY_CONFIG_CLOUD_NAME,
  api_key :process.env.CLOUDNAIRY_CONFIG_API_KEY,
  api_secret :process.env.CLOUDNAIRY_CONFIG_API_SECRET,
  secure:true

})


// export const registerUserController = async (req, res) => {
//   try {
//     const { name, email, password , role } = req.body;

//     if (!name || !email || !password ) {
//       return res.status(400).json({
//         message: 'Please provide name, email, and password.',
//         error: true,
//         success: false,
//       });
//     }
//     if (!role) {
//       return res.status(400).json({
//         message: 'Please provide role.',
//         error: true,
//         success: false,
//       });
//     }


//     const existingUser = await userModel.findOne({ email });
//     if (existingUser) {
//       return res.status(409).json({
//         message: 'A user with this email already exists.',
//         error: true,
//         success: false,
//       });
//     }

//     // Generate a 6-digit OTP for email verification.
//     const verifyCode = Math.floor(100000 + Math.random() * 900000).toString();

//     //  Hash the user's password for security.
//     const salt = await bcryptjs.genSalt(10);
//     const hashPassword = await bcryptjs.hash(password, salt);

//     //  Create a new user document with the hashed password and OTP.
//     const newUser = new userModel({
//       name,
//       email,
//       password: hashPassword,
//       otp: verifyCode,
//       role:role,
//       // OTP expires in 10 minutes (10 * 60 * 1000 = 600000 milliseconds).
//       otpExpires: Date.now() + 600000,
//     });

//     await newUser.save();

//     //  Send the verification email to the new user.
//     await sendEmailFun({
//       to: email,
//       subject: 'Verify your email for E-commerce App',
//       text: "",
//       html: verificationEmail(name, verifyCode),
//     });

//     // 9. Generate a JWT token for the user.
//     const token = jwt.sign(
//       { email: newUser.email, id: newUser._id },
//       process.env.JSON_WEB_TOKEN_SECRET_KEY,
//       { expiresIn: '10h' } 
//     );

//     return res.status(201).json({
//       success: true,
//       error: false,
//       message: 'User registered successfully! Please check your email to verify your account.',
//       token,
//       // Optional: You might want to return some user data, but not the password or OTP.
//       data: {
//         _id: newUser._id,
//         name: newUser.name,
//         email: newUser.email,
//         verify_email: newUser.verify_email,
//         role: newUser.role
//       },
//     });
//   } catch (error) {
//     console.error('Registration Error:', error); 
//     return res.status(500).json({
//       message: error.message || 'An unexpected error occurred during registration.',
//       error: true,
//       success: false,
//     });
//   }
// };

// export const loginUserController = async (req ,res)=>{
//  try {
//    const { email ,password , role} = req.body;
//   const user  = await userModel.findOne({email:email})
//   // const userRole = await userModel.findOne({role:role})
//   if(!user){
//     res.status(400).json({
//       message:"user not found ",
//       error:true,
//       success:false,
//     })
//   }
//     if(user.status !=="Active"){
//     res.status(400).json({
//       message:"user Not active contact to Admin  ",
//       error:true,
//       success:false,
//     })
//   }
//    if(user.verify_email !== true){
//     res.status(400).json({
//       message:"please verify your email   ",
//       error:true,
//       success:false,
//     })
//   }
//   if(user.role !== "Admin"){
//     res.status(400).json({
//       message:"Please Contact To admin to access the admin page  ",
//       error:true,
//       success:false
//     })
//   }
    
//   const checkPassword = await bcryptjs.compare(password ,user.password);
//   if(!checkPassword){
//     return res.status(400).json({
//       message:"Check Your Password",
//       error:true,
//       success:false,
//     }) 
//   }
//   const accessToken = await genrateAccessToken(user._id)
//   const refreshToken = await genrateRefreshToken(user._id)
// const updateUser = await userModel.findByIdAndUpdate(user?._id,{
//   last_login_date : new Date()
// })
// const cookiesOPtion  ={
//   httpOnly :true,
//   secure :true ,
//   sameSite :'none'
// }
// res.cookie('accessToken',accessToken,cookiesOPtion)
// res.cookie('refreshToken',refreshToken,cookiesOPtion)

// return res.json({
//    message:"Login Successfully",
//       error:false,
//       success:true,
//       data:{
//         accessToken,
//         refreshToken,
//         role:user.role,
        
        
//       }
// })
//  } catch (error) {
//    console.error('Login user  :', error); 
       
//     return res.status(500).json({
//       message: error.message || 'An unexpected error occurred during Login  Verification.',
//       error: true,
//       success: false,
//     }); 
//  }
// }





// user info register


export const registerUserController = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: 'Please provide name, email, and password.',
        error: true,
        success: false,
      });
    }

    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        message: 'A user with this email already exists.',
        error: true,
        success: false,
      });
    }

    // Generate a 6-digit OTP for email verification.
    const verifyCode = Math.floor(100000 + Math.random() * 900000).toString();

    //  Hash the user's password for security.
    const salt = await bcryptjs.genSalt(10);
    const hashPassword = await bcryptjs.hash(password, salt);

    //  Create a new user document with the hashed password and OTP.
    const newUser = new userModel({
      name,
      email,
      password: hashPassword,
      otp: verifyCode,
      // OTP expires in 10 minutes (10 * 60 * 1000 = 600000 milliseconds).
      otpExpires: Date.now() + 600000,
    });

    await newUser.save();

    //  Send the verification email to the new user.
    await sendEmailFun({
      to: email,
      subject: 'Verify your email for E-commerce App',
      text: "",
      html: verificationEmail(name, verifyCode),
    });

    // 9. Generate a JWT token for the user.
    const token = jwt.sign(
      { email: newUser.email, id: newUser._id },
      process.env.JSON_WEB_TOKEN_SECRET_KEY,
      { expiresIn: '10h' } 
    );

    return res.status(201).json({
      success: true,
      error: false,
      message: 'User registered successfully! Please check your email to verify your account.',
      token,
      // Optional: You might want to return some user data, but not the password or OTP.
      data: {
        _id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        verify_email: newUser.verify_email,
      },
    });
  } catch (error) {
    console.error('Registration Error:', error); 
    return res.status(500).json({
      message: error.message || 'An unexpected error occurred during registration.',
      error: true,
      success: false,
    });
  }
};
// user verification email otp
export  const  verifyEmailController = async (req,res) =>{
    try {
        const {email , otp} = req.body ;
 const user = await userModel.findOne({email});
        if(!user){
            return res.status(400).json({ error:true , success:false , message:"user not found"})
        }
        const isCodeValid =user.otp === otp ;
        const isCodeNotExp =user.otpExpires > Date.now();
        if(isCodeValid && isCodeNotExp){
            user.verify_email = true;
            user.otp = null ;
            user.otpExpires = null;
            await user.save();
            return res.status(200).json({ error:false, success :true, message:"email Verified Sussefully"})

        }else if (!isCodeValid){
            return res.status(400).json({error:true ,success: false, message:"invalid Otp "})
        }else {
            return res.status(400).json({error :true, success:false, message:"otp Exipired"})
        }
    } catch (error) {
        console.error('otp Error :', error); 
       
    return res.status(500).json({
      message: error.message || 'An unexpected error occurred during otp Verification.',
      error: true,
      success: false,
    }); 
    }
}
// login user
export const loginUserController = async (req ,res)=>{
 try {
   const { email ,password} = req.body;
  const user  = await userModel.findOne({email:email})
  if(!user){
    res.status(400).json({
      message:"user not found ",
      error:true,
      success:false,
    })
  }
    if(user.status !=="Active"){
    res.status(400).json({
      message:"user Not active contact to Admin  ",
      error:true,
      success:false,
    })
  }
   if(user.verify_email !== true){
    res.status(400).json({
      message:"please verify your email   ",
      error:true,
      success:false,
    })
  }
    
  const checkPassword = await bcryptjs.compare(password ,user.password);
  if(!checkPassword){
    return res.status(400).json({
      message:"Check Your Password",
      error:true,
      success:false,
    }) 
  }
  const accessToken = await genrateAccessToken(user._id)
  const refreshToken = await genrateRefreshToken(user._id)
const updateUser = await userModel.findByIdAndUpdate(user?._id,{
  last_login_date : new Date()
})
const cookiesOPtion  ={
  httpOnly :true,
  secure :true ,
  sameSite :'none'
}
res.cookie('accessToken',accessToken,cookiesOPtion)
res.cookie('refreshToken',refreshToken,cookiesOPtion)

return res.json({
   message:"Login Successfully",
      error:false,
      success:true,
      data:{
        accessToken,
        refreshToken,
        
      }
})
 } catch (error) {
   console.error('Login user  :', error); 
       
    return res.status(500).json({
      message: error.message || 'An unexpected error occurred during Login  Verification.',
      error: true,
      success: false,
    }); 
 }
}
export const authWithGoogleController = async (req ,res)=>{
 try {
   const { name, email, password, avatar,mobile, signUpWithGoogle, role ,verify_email} = req.body;

    
    const existingUser = await userModel.findOne({ email });

    if (!existingUser) {
      const user = await userModel.create({
        name:name,
        email:email,
        mobile:mobile,
        password:"null",
        avatar:avatar,
        signUpWithGoogle:true,
        role:"User",
        verify_email:true
        
      });
      await user.save();
      const accessToken = await genrateAccessToken(user._id);
      const refreshToken = await genrateRefreshToken(user._id);
       await userModel.findByIdAndUpdate(user?._id,{last_login_date:new Date()})
       const cookiesOption = {
        httpOnly:true,
        secure:true,
        sameSite:"None",
       }
       res.cookie('accessToken',accessToken, cookiesOption)
       res.cookie('refreshToken',refreshToken, cookiesOption)
       return res.status(200).json({
        massage:"Login Successfully",
        error:false,
        success:true,
        data:{
          accessToken,
          refreshToken
        }
       })



    }else{
       const accessToken = await genrateAccessToken( existingUser._id);
      const refreshToken = await genrateRefreshToken( existingUser._id);
       await userModel.findByIdAndUpdate( existingUser?._id,{last_login_date:new Date()})
       const cookiesOption = {
        httpOnly:true,
        secure:true,
        sameSite:"None",
       }
       res.cookie('accessToken',accessToken, cookiesOption)
       res.cookie('refreshToken',refreshToken, cookiesOption)
       return res.status(200).json({
        massage:"Login Successfully",
        error:false,
        success:true,
        data:{
          accessToken,
          refreshToken
        }
       })
    }

 } catch (error) {
   console.error('Login user  :', error); 
       
    return res.status(500).json({
      message: error.message || 'An unexpected error occurred during Login  Verification.',
      error: true,
      success: false,
    }); 
 }
}
// logout user
export  const logoutController =async(req,res)=>{
try {
  const userid =req.userid
  const cookiesOption ={
      httpOnly :true,
  secure :true ,
  sameSite :'none'
  }
  res.clearCookie('accessToken',cookiesOption)
res.clearCookie('refreshToken',cookiesOption)
const removeRefreshToken = await userModel.findByIdAndUpdate(userid,{
  refresh_token : ""
})
return res.json({
  message : "Logout Successfully",
  error:false,
  success:true
})

} catch (error) {
  console.error('Logout user  :', error); 
       
    return res.status(500).json({
      message: error.message || 'An unexpected error occurred during Logout  Verification.',
      error: true,
      success: false,
    }); 
}

}
// image upload
var imagesArray =[];

// export const userAvatorController = async (req,res)=>{
//   try {
//     imagesArray = [];
// const userId =req.userId;
// const image = req.files;
// const user = await userModel.findOne({_id:userId})
// if (!user){
//   return   res.status(500).json({
//     message:"user not found",
//     error:true,
//     success:false
//   })
// }
// // to find only image id 
// const imageUrl = user.avatar;
// const urlArray = imageUrl.split('/')
// const image1 = urlArray[urlArray.length - 1]; // [https://localhost:8000/image/0125481455] to find only image id eg:0125481455
// const imageName = image1.split(".")[0];
// if(imageName){
// const response = await cloudinary.uploader.destroy(
//   imageName,
// { message : "image delete and change from cloudnairy",},
//   (err,result)=>{
// // console.log(imageName)
//   }
// )
// }
// const options ={
//     use_filename:true,
//     unique_filename:false,
//     overwrite:false,
//   };
// for(let i=0 ; i<image?.length; i++){
// //  const imageUrl = image[i].path;

   
//   const img = await cloudinary.uploader.upload(
//    image[i].path,
//     options,
//     function(err,result){
//       imagesArray.push(result.secure_url);
//       fs.unlinkSync(`uploads/${image[i].filename}`);
//     }
//   )
// }
// user.avatar =imagesArray[0];
// await user.save();
// return res.status(200).json({
//   _id:userId,
//   avator:imagesArray[0]
// });

//   } catch (error) {
//      console.error('image Avatar upload  :', error); 
       
//     return res.status(500).json({
//       message: error.message || 'An unexpected error occurred during userAvatorController   Verification.',
//       error: true,
//       success: false,
//     }); 
//   }
// }

// remove image from cloudnairy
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

export const userAvatorController = async (req, res) => {
  try {
    const files = req.files; // avatar image
    const userId = req.userId;

    if (!files || files.length === 0) {
      return res.status(400).json({
        success: false,
        error: true,
        message: "No avatar image found.",
      });
    }

    // Find user
    const user = await userModel.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        error: true,
        message: "User not found.",
      });
    }

     

    if (user.avatar) {
      // Example URL:
      // https://res.cloudinary.com/demo/image/upload/v1731341234/userAvatar/xyz123.jpg
      const urlParts = user.avatar.split("/");

      const fileWithExt = urlParts[urlParts.length - 1]; // xyz123.jpg
      const folderName = urlParts[urlParts.length - 2];   // userAvatar
      const publicId = `${folderName}/${fileWithExt.split(".")[0]}`;

      await cloudinary.uploader.destroy(publicId);
    }

     

    const uploadOptions = {
      folder: "userAvatar",
      use_filename: true,
      unique_filename: true,
      overwrite: false,
    };

    // Expecting only 1 avatar image
    const file = files[0];

    const uploadedImage = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        uploadOptions,
        (err, result) => {
          if (err) return reject(err);
          resolve(result.secure_url);
        }
      );

      // Upload buffer file
      streamifier.createReadStream(file.buffer).pipe(uploadStream);
    });

     
    user.avatar = uploadedImage;
    await user.save();

    return res.status(200).json({
      success: true,
      error: false,
      message: "Avatar updated successfully.",
      avatar: uploadedImage,
      userId,
    });

  } catch (error) {
    console.error("User Avatar Upload Error:", error);
    return res.status(500).json({
      success: false,
      error: true,
      message:
        error.message || "An unexpected error occurred in userAvatarController.",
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

    //   Combine folder + filename (without extension)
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
export const updateUserDetails = async (req,res) => {
try {
  const userId =req.userId; //auth middleware
  const {name, email, mobile, password } = req.body;
  const userExist =await userModel.findOne({_id:userId})  
  if(!userExist){
    return res.status(400).json({
      message:"the user can not be updated "
    })
  }
  let verifyCode ="";
  if(email !== userExist.email){
    verifyCode =Math.floor(100000 + Math.random()*9000001).toString();
  }
  //genrate new password
let hashPassword ="";
if(password){
  const salt = await bcryptjs.genSalt(10)
  hashPassword = await bcryptjs.hash(password, salt)
}else{
  hashPassword = userExist.password
}
const updateUser = await userModel.findByIdAndUpdate(
  userId,{
    name:name,
   mobile:mobile,
    email:email,
    verify_email:email !== userExist.email ? false : true,
    password:hashPassword,
    otp: verifyCode !== "" ? verifyCode:null,
    oypExpires:verifyCode !== "" ? Date.now() + 600000 : ''
  },
  {new:true}
)

if(email !== userExist.email){
  //send verification email
 await sendEmailFun({
      to: email,
      subject: 'Verify your email for E-commerce App',
      text: "",
      html: verificationEmail(name, verifyCode),
    });

}
return res.json({
  message:"user update Successfully",
  error:false,
  success:true,
  user:{
    name:updateUser?.name,
    _id:updateUser?._id,
    email:updateUser?.email,
    mobile:updateUser?.mobile,
    avatar:updateUser?.avatar,




  }

})

} catch (error) {
   console.error('Error update user :', error);
    return res.status(500).json({
      message: 'An internal server error occurred while update  the user.',
      error: error.message,
    });
} 
}


// forgot Password
export const fotgotPassword = async (req, res) => {
    try {
        // The client  send the user's email or other identifier
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({
                message: "Email is required to resend OTP.",
                success: false,
                error: true
            });
        }

        // Find the user by their email address
        const userExist = await userModel.findOne({ email });

        if (!userExist) {
            return res.status(404).json({
                message: "User with this email not found.",
                success: false,
                error: true
            });
        }

      

        // If OTP has expired or doesn't exist, generate a new one
        const newVerifyCode = Math.floor(100000 + Math.random() * 900000).toString();
        const newOtpExpires = Date.now() + 600000; // New expiration time (10 minutes from now)

        // Update the user's document in the database with the new OTP and expiration time
        const updatedUser = await userModel.findByIdAndUpdate(
            userExist._id,
            {
                otp: newVerifyCode,
                otpExpires: newOtpExpires
            },
            { new: true } // Return the updated document
        );
await updatedUser.save();
        // Send the new OTP to the user's email
        await sendEmailFun({
            to: updatedUser.email,
            subject: "Verify OTP for Ecomrance App",
            text: "forgotPassword Otp",
            html: verificationEmail(updatedUser.name, newVerifyCode)
        });

        // Return a success response
        return res.status(200).json({
            message: "New OTP has been sent successfully!",
            success: true,
            error: false
        });

    } catch (error) {
        console.error('Error resending OTP:', error);
        return res.status(500).json({
            message: 'An internal server error occurred while resending the OTP.',
            error: error.message,
            success: false
        });
    }
};

//verifyEmail


//ye api send an error ye resolve hony waly ha 
export const verifyForgotOtp = async (req,res) => {
  try {
     const {email , otp} = req.body;
  const user = await userModel.findOne({email:email})
if (!otp || !email){
  return res.status(400).json({
    message:"provide required field email & otp",
    error:true,
    success:false,

  })
}

if (!user){
  return res.status(400).json({
    message:"email not available",
    error:true,
    success:false,

  })
}


if (otp !== user.otp){
  return res.status(400).json({
    message:"invalid otp",
    error:true,
    success:false,

  })
}

 const currentTime = new Date().toISOString();
//  const otpExpirationTime = userExist.otpExpires ? userExist.otpExpires.getTime() : 0;
        
   // If the current OTP has not expired, tell the user to wait
    if (user.otpExpires < currentTime) {
       return res.status(400).json({
        message: "OTP is expired ",
        success: false,
        error: true
       });
   }
   user.otp = ""
   user.otpExpires = ""
await user.save();
 return res.status(200).json({
    message:"otp verified",
    error:false,
    success:true,
})
  } catch (error) {
     console.error('Error resending OTP:', error);
        return res.status(500).json({
            message: 'An internal server error occurred while resending the OTP.',
            error: error.message,
            success: false
        });
  }
 
}
//reset Password 
export const resetPassword = async (req,res) => {
  try {
    const {email, oldPassword, newPassword, confirmPassword} = req.body;
    if(!email || !newPassword || !confirmPassword){
      return res.status(400).json({
       error:true,
       success: false,
       message:'Provide required field email & new Password & confirm Password. ' ,

      })
    }
    const user = await userModel.findOne({email})
    if (!user){
       return res.status(500).json({
            message: 'email is not available.',
            error: true,
            success: false
        });
    }
    if(user?.signUpWithGoogle === false ){
      const checkPassword = await bcryptjs.compare(oldPassword, user.password)
    if(!checkPassword){
      return res.status(400).json({
          message: 'your old Password is wrong',
            error: true,
            success: false
      })
    }
    }
    const checkPassword = await bcryptjs.compare(oldPassword, user.password)
    if(!checkPassword){
      return res.status(400).json({
          message: 'your old Password is wrong',
            error: true,
            success: false
      })
    }
    if (newPassword !== confirmPassword){
       return res.status(500).json({
            message: 'newPassword and confirmPassword must be same.',
            error: true,
            success: false
        });
    }
   const salt = await bcryptjs.genSalt(10);
   const hashPassword = await bcryptjs.hash(newPassword, salt);
   user.password = hashPassword
   user.signUpWithGoogle = false;

   await user.save()
  //  const update  = await userModel.findByIdAndUpdate(
  //   user._id,
  //   {
  //     password:hashPassword,
  //   })
    return res.json({
      message:"Password update Successfully",
      error:false,
      success:true
    })
  } catch (error) {
     console.error('Error reset Password:', error);
        return res.status(500).json({
            message: 'An internal server error occurred while reset Password.',
            error: error.message,
            success: false
        });
  }
}


export const ForgetResetPassword = async (req, res) => {
  try {
    const { email, newPassword, confirmPassword } = req.body;

    //   Validate input
    if (!email || !newPassword || !confirmPassword) {
      return res.status(400).json({
        success: false,
        error: true,
        message: "Email, new password, and confirm password are required.",
      });
    }

    //   Check user
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(404).json({
        success: false,
        error: true,
        message: "User with this email does not exist.",
      });
    }

    //   Confirm passwords match
    if (newPassword !== confirmPassword) {
      return res.status(400).json({
        success: false,
        error: true,
        message: "New password and confirm password must match.",
      });
    }

    //   Hash new password
    const salt = await bcryptjs.genSalt(10);
    const hashedPassword = await bcryptjs.hash(newPassword, salt);

    //   Update user password
    user.password = hashedPassword;
    user.signUpWithGoogle = false;  
    await user.save();

    //   Respond success
    return res.status(200).json({
      success: true,
      error: false,
      message: "Password has been reset successfully.",
    });
  } catch (error) {
    console.error("Forgot Password Error:", error);
    return res.status(500).json({
      success: false,
      error: true,
      message: "An internal server error occurred while resetting password.",
      details: error.message,
    });
  }
};


//refresh token
export const refreshToken = async (req,res) => {
   try {
    const refreshToken =req.cookies.refreshToken || req?.header?.authorization?.
    split(" ")[1] //bearer token 
 if (!refreshToken){
       return res.status(401).json({
            message: 'invalid token.',
            error: true,
            success: false
        });
    }
const verifyToken = await jwt.verify(refreshToken, process.env.SECRET_KEY_REFRESH_TOKEN)
if (!verifyToken){
 return res.status(401).json({
            message: 'refresh token is expired',
            error: true,
            success: false
        });
}
const userId = verifyToken?._id;
const newAccessToken = await genrateAccessToken(userId)
const cookiesOption = {
  httpOnly : true,
  secure :true,
  sameSite : "None"
}
res.cookie('accessToken',newAccessToken,cookiesOption)
 return res.json({
    message:"new Access token genrated",
    error:false,
    success:true,
    data:  {
     accessToken:newAccessToken
    }
    })
  } catch (error) {
     console.error('Error refresh Token:', error);
        return res.status(500).json({
            message: 'An internal server error occurred while in refresh token.',
            error: error.message,
            success: false
        });
  }
}

export const userDetails = async (req,res) => {
   try {
    const userId =req.userId;
    const user =  await userModel.findById(userId).select('-password -refresh_token ').populate('adress_details')
     return res.json({
            message: ' user Details.',
            data:user,
            error: false,
            success: true
        });
  } catch (error) {
     console.error('Error in user details:', error);
        return res.status(500).json({
            message: 'An internal server error occurred while user Details.',
            error: error.message,
            success: false
        });
  }
}

export const getAllUser = async (req,res) => {
  try {
    const user = await userModel.find().sort({ createdAt: -1 }).select("-password");
    if(!user){
       return res.status(400).json({
            // message: '  Review added successfully',
            error: true,
            success: false
        });
    }
     return res.status(200).json({
            // message: '  Review get successfully',
            error: false,
            success: true,
            user:user
        });

    
    
  } catch (error) {
     console.error('Error in get All user details:', error);
        return res.status(500).json({
            message: 'An internal server error occurred while user Details.',
            error: error.message,
            success: false
        });
  }
}
// export const deleteUser = async (req,res) => {
//   try {
// const user = await userModel.findById(req.params.id)

// if (!user ){
//   return res.status(400).json({
//     message:"user not found to delete ",
//     success:false,
//   })
// }

// const deleteUser = await userModel.findByIdAndDelete(req.params.id);
// if(!deleteUser){
//   return res.status(404).json({
//     message:"user not deleted",
//     error:true,

//   })
// }
// return res.status(200).json({
//     message:"user  deleted",
//     error:false,
//     success:true

//   })
// } catch (error) {
//      console.error("Error get in delete user:", error);
//     res.status(500).json({
//       message: "An internal server error occurred while delete user.",
//       error: error.message,
//     });
//   }
// }
export const deleteUser = async (req, res) => {
  try {
    const deletedUser = await userModel.findByIdAndDelete(req.params.id);

    if (!deletedUser) {
      return res.status(404).json({
        message: "User not found or already deleted",
        success: false,
      });
    }

    return res.status(200).json({
      message: "User deleted successfully",
      success: true,
    });
  } catch (error) {
    console.error("Error deleting user:", error);
    res.status(500).json({
      message: "An internal server error occurred while deleting user.",
      error: error.message,
    });
  }
};

export const deleteAllUser = async (req,res) => {
 
const {ids} = req.body
if(!ids || !Array.isArray(ids)){
  return res.status(400).json({
    error:true,
    success:false,
    message:"delete All user ids not found"
  })
  
}

 try {
await userModel.deleteMany({ _id: {$in : ids}})
return res.status(200).json({
  message :"All user Delete Successfully",
  error:false,
  success:true
})

} catch (error) {
     console.error("Error get in delete user", error);
    res.status(500).json({
      message: "An internal server error occurred while delete All user.",
      error: error.message,
    });
  }
}
// Review Controller
export const addReview = async (req,res) => {
  try {
    const {images , review , name, rating, userId , productId} = req.body;
    const userReview = new reviewModel({
      images:images,
      userId:userId,
      name:name,
      review:review,
      rating:rating,
      productId:productId,
      
    })
    await userReview.save();
    await productModel.findByIdAndUpdate(productId, {
    $inc: { numReviews: 1 } // Ye automatically 1 plus kary ga
});
     return res.json({
            message: '  Review added successfully',
            error: false,
            success: true
        });
  } catch (error) {
     console.error('Error in user details:', error);
        return res.status(500).json({
            message: 'An internal server error occurred while user Details.',
            error: error.message,
            success: false
        });
  }
}
export const getReview = async (req,res) => {
  try {
    const productId = req.query.productId;
    //test he is not working
    const reviews = await reviewModel.find({productId:productId});
    if(!reviews){
       return res.status(400).json({
            // message: '  Review added successfully',
            error: true,
            success: false
        });
    }
     return res.status(200).json({
            // message: '  Review get successfully',
            error: false,
            success: true,
            reviews:reviews
        });

    
    
  } catch (error) {
     console.error('Error in user details:', error);
        return res.status(500).json({
            message: 'An internal server error occurred while user Details.',
            error: error.message,
            success: false
        });
  }
}
export const getAllReview = async (req,res) => {
  try {
    const review = await reviewModel.find();
    if(!review){
       return res.status(400).json({
            // message: '  Review added successfully',
            error: true,
            success: false
        });
    }
     return res.status(200).json({
            // message: '  Review get successfully',
            error: false,
            success: true,
            review:review
        });

    
    
  } catch (error) {
     console.error('Error in get All review:', error);
        return res.status(500).json({
            message: 'An internal server error occurred while user Details.',
            error: error.message,
            success: false
        });
  }
}


 


