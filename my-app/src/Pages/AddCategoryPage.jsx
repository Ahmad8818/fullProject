// import React, { useEffect, useState } from 'react'
// import CloudUploadIcon from '@mui/icons-material/CloudUpload';
// import { Button, TextField, Typography } from '@mui/material';
// import AddIcon from '@mui/icons-material/Add';
// import { deleteImages, getData, postData, postImages } from '../utils/api';
// import CircularProgress from '@mui/material/CircularProgress';
// import { CiCircleRemove } from "react-icons/ci";
// import toast, { Toaster } from 'react-hot-toast';
// import { useNavigate } from 'react-router-dom';

// const AddCategoryPage = ({ onBackClick , category  }) => {
//   const alertBox = (type, msg )=>{
//   if(type==='success'){
//     toast.success(msg)
//   }
//   if(type==="error"){
//     toast.error(msg)
//   }
// }
//   const [formData , setFormData] = useState({
//     name:"",
//     images:[],
    
//   })
//   const navigate = useNavigate()
//   const [loading, setIsLoading] = useState(false);
//   const [preview,setPreview] =  useState([])
// const [uploading, setuploading] = useState(false)
// // const selectedImages = [];


// // const onChangeFile = async (e, apiEndPoint) => {
// //   try {
// //     // setPreview([])
// //    const files = e.target.files
// //   setuploading(true)
// // const formData1 = new FormData();

// // for(var i = 0 ; i < files.length; i++){
// //   if(files[i] &&  
// //     (
// //       files[i].type === 'image/jpeg' ||
// //       files[i].type === 'image/jpg' ||
// //       files[i].type === 'image/png' ||
// //       files[i].type === 'image/webp' 
// //     )){
// //       const file = files[i];
// //       selectedImages.push(file)
// //       formData1.append('images', file)
      
// //       postImages(apiEndPoint, formData1).then((res)=>{
// //         setuploading(false)
// //         // setPreview(res?.data?.images)
// //         if (res?.data?.images?.length > 0) {
// //               setPreview((prev) => [...prev, ...res.data.images]);
// //             }
        
// //       })
      
// //     }else{
// //       alertBox("error","please select a valid jpg & png image file ")
// //       setuploading(false)
// //       return false;
    
// //     }
// // }
// //   } catch (error) {
// //     console.log(error)
// //   }
// // }
//   const onChangeInput = (e) =>{
//     const {name , value} = e.target
//          setFormData((prev)=>{
//               return {
//                 ...prev,
//                 [name]: value
//               }
//             })
//           }
//   const onChangeFile = async (e, apiEndPoint) => {
//   try {
//     const files = e.target.files;
//     setuploading(true);
//     const formData1 = new FormData();

//     for (let i = 0; i < files.length; i++) {
//       const file = files[i];
//       if (!["image/jpeg", "image/jpg", "image/png", "image/webp"].includes(file.type)) {
//         alertBox("error", "Please select a valid jpg, jpeg, png, or webp file");
//         setuploading(false);
//         return;
//       }

//       formData1.append("images", file);
//     }

//     const res = await postImages(apiEndPoint, formData1);
//     setuploading(false);

//     if (res?.data?.images?.length > 0) {
//       setPreview((prev) => [...prev, ...res.data.images]);
//       setFormData((prev) => ({
//         ...prev,
//         images: [...prev.images, ...res.data.images],
//       }));
//     }
//   } catch (error) {
//     console.error(error);
//     setuploading(false);
//   }
// };

//   // const setPreviewFun = (previewArr) => {
//   //   setPreview(previewArr)
//   //   setFormData(()=>({
//   //     ...preview,
//   //     images:previewArr
//   //   }))
//   // };
 

// const removeImage = async (image, index) => {
//   try {
//     //  First remove from Cloudinary
//     const res = await deleteImages(`/api/category/deleteImage?img=${image}`);
//     console.log(res.data);

//     if (res.data?.result?.result === "ok") {
//       //  Then remove from preview state so <img> doesn't show
//       setPreview((prev) => prev.filter((_, i) => i !== index));

//       //  Also update formData images
//       setFormData((prev) => ({
//         ...prev,
//         images: prev.images.filter((_, i) => i !== index),
//       }));
//     } else {
//       console.warn("Failed to delete image:", res.data);
//     }
//   } catch (error) {
//     console.error("Error deleting image:", error);
//   }
// };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);
//     if(formData.name === ""){
       
//       alertBox("error", "please enter category name ")
//     setIsLoading(false);
//       return false

//     }
//     if(preview?.length === 0){
       
//     alertBox("error", "please select image for category ")
//     setIsLoading(false);

//       return false

//     }
// postData(`/api/category/createCategory` , formData).then((res)=>{
//   console.log(res)


// setIsLoading(false)
// // onBackClick()

// navigate("/categoriesSection")
// })

    


  
//    };

//   return (
//     <section className="bg-white shadow-md !p-6 rounded-lg w-full mx-auto">
//       <div className="flex justify-between items-center !mb-6">
//         <h3 className="text-2xl font-semibold text-gray-800">Add New Category</h3>
//         <Button
//           variant="outlined"
//           onClick={()=>{navigate("/categoriesSection")}}
//           sx={{
//             py: 1,
//             px: 2,
//             borderRadius: '8px',
//             textTransform: 'none',
//           }}
//         >
//           Back to List
//         </Button>
//       </div>

//       <form onSubmit={handleSubmit}>

//         <TextField
        
//           fullWidth
//           label="Category Name"
//           variant="outlined"
//           margin="normal"
//           name='name'
//           value={formData.name}
//           onChange={onChangeInput}
//           required
//           sx={{ borderRadius: '8px' }}
//         />

//         <Typography variant="body1" sx={{ mt: 2, mb: 1 }}>
//           Category Image
//         </Typography>

//         {/* Upload Box */}
//         <div className="flex items-center justify-center w-full md:w-[40%]">
//           <label
//             htmlFor="dropzone-file"
//             className="flex flex-col items-center justify-center w-full h-40 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100"
//           >
//             <div className="flex flex-col items-center justify-center !pt-5 !pb-6">
//               <CloudUploadIcon sx={{ fontSize: 40, color: 'text.secondary' }} />
//               <p className="!mb-2 text-sm text-gray-500">
//                 <span className="font-semibold">Click to upload</span> or drag and drop
//               </p>
//               <p className="text-xs text-gray-500">SVG, PNG, JPG or GIF (MAX. 800x400px)</p>
//             </div>
//             <input
//               id="dropzone-file"
//               type="file"
//               accept="image/*"
//               className="hidden"
//               // onChange={onChangeFile}
//                onChange={(e)=>{
//                   onChangeFile(e, "/api/category/uploadCategoryImages")
//                  }}
//                  multiple
//                  name="images"
//                  setPreview={setPreview}
//             />


            
//           </label>
//         </div>
//         {/* <CiCircleRemove className=' bg-[red] rounded-full text-white ' /> */}

//         {/* Preview Image */}
//             <div className="!mt-4 flex items-center space-x-4 border border-gray-200 rounded-lg p-4 "  >

//        {

//         preview?.length > 0 && preview?.map((image, index)=>{
//          return(
//               <span className="relative flex gap-1" key={index}>
//                <CiCircleRemove className=' bg-[red] rounded-full text-white text-[18px] absolute  bottom-21 left-21' 
//               onClick={()=>{removeImage(image , index)}}
//               />
//               <img
//                src={image}
//               alt="Category Preview"
//               className="w-24 h-24 object-cover rounded-md"
//             />
//               </span>

            
//          )
//         })
//        }
//           </div>

        
//         {/* Submit Button */}
//         <Button
//           type="submit"
//           variant="contained"
//           startIcon={<AddIcon />}
//           disabled={loading}
//           sx={{
//             bgcolor: '#2563EB',
//             '&:hover': { bgcolor: '#1D4ED8' },
//             py: 1.5,
//             px: 3,
//             fontWeight: 'bold',
//             borderRadius: '8px',
//             boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
//             textTransform: 'none',
//             mt: 4,
//           }}
//         >
//           {loading === true ? <CircularProgress/> : "Add New Category"}
//         </Button>
//       </form>
//     </section>
//   )
// }

// export default AddCategoryPage




import React, { useState } from 'react';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { Button, TextField, Typography, CircularProgress } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { deleteImages, postData, postImages } from '../utils/api';
import { CiCircleRemove } from 'react-icons/ci';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const AddCategoryPage = ({ onBackClick }) => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    images: [], // stores uploaded images
  });
  const [preview, setPreview] = useState([]); // preview images
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);

  const alertBox = (type, msg) => {
    if (type === 'success') toast.success(msg);
    if (type === 'error') toast.error(msg);
  };

  // Handle file selection & upload
  const onChangeFile = async (e) => {
    try {
      const files = Array.from(e.target.files);
      if (files.length === 0) return;

      setUploading(true);
      const formData1 = new FormData();
      files.forEach((file) => {
        if (!['image/jpeg', 'image/jpg', 'image/png', 'image/webp'].includes(file.type)) {
          alertBox('error', 'Please select a valid jpg, jpeg, png, or webp file');
          setUploading(false);
          return;
        }
        formData1.append('images', file);
      });

      const res = await postImages('/api/category/uploadCategoryImages', formData1);
      setUploading(false);

      if (res?.data?.images?.length > 0) {
        setPreview((prev) => [...prev, ...res.data.images]);
        setFormData((prev) => ({
          ...prev,
          images: [...prev.images, ...res.data.images], // keep formData in sync
        }));
      }
    } catch (error) {
      console.error(error);
      setUploading(false);
      alertBox('error', 'Image upload failed');
    }
  };

  // Handle input change
  const onChangeInput = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Remove image from Cloudinary and state
  const removeImage = async (image, index) => {
    try {
      const res = await deleteImages(`/api/category/deleteImage?img=${image}`);
      if (res.data?.result?.result === 'ok') {
        setPreview((prev) => prev.filter((_, i) => i !== index));
        setFormData((prev) => ({
          ...prev,
          images: prev.images.filter((_, i) => i !== index),
        }));
        alertBox('success', 'Image deleted');
      } else {
        alertBox('error', 'Failed to delete image');
      }
    } catch (error) {
      console.error('Error deleting image:', error);
      alertBox('error', 'Error deleting image');
    }
  };

  // Handle category creation
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      alertBox('error', 'Please enter category name');
      return;
    }
    if (formData.images.length === 0) {
      alertBox('error', 'Please upload at least one image');
      return;
    }

    setLoading(true);
    try {
      const res = await postData('/api/category/createCategory', formData);
      setLoading(false);
      if (res?.data?.success) {
        alertBox('success', 'Category created successfully');
        navigate('/categoriesSection');
      } else {
        alertBox('error', res?.data?.message || 'Failed to create category');
      }
    } catch (error) {
      console.error(error);
      setLoading(false);
      alertBox('error', 'Category creation failed');
    }
  };

  return (
    <section className="bg-white shadow-md !p-6 rounded-lg w-full mx-auto">
      <div className="flex justify-between items-center !mb-6">
        <h3 className="text-2xl font-semibold text-gray-800">Add New Category</h3>
        <Button
          variant="outlined"
          onClick={() => navigate('/categoriesSection')}
          sx={{ py: 1, px: 2, borderRadius: '8px', textTransform: 'none' }}
        >
          Back to List
        </Button>
      </div>

      <form onSubmit={handleSubmit}>
        <TextField
          fullWidth
          label="Category Name"
          variant="outlined"
          margin="normal"
          name="name"
          value={formData.name}
          onChange={onChangeInput}
          required
        />

        <Typography variant="body1" sx={{ mt: 2, mb: 1 }}>
          Category Images
        </Typography>

        <div className="flex items-center justify-center w-full md:w-[40%]">
          <label
            htmlFor="dropzone-file"
            className="flex flex-col items-center justify-center w-full h-40 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100"
          >
            <div className="flex flex-col items-center justify-center !pt-5 !pb-6">
              <CloudUploadIcon sx={{ fontSize: 40, color: 'text.secondary' }} />
              <p className="!mb-2 text-sm text-gray-500">
                <span className="font-semibold">Click to upload</span> or drag and drop
              </p>
              <p className="text-xs text-gray-500">SVG, PNG, JPG, or WEBP</p>
            </div>
            <input
              id="dropzone-file"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={onChangeFile}
              multiple
            />
          </label>
        </div>

        {/* Preview */}
        {preview.length > 0 && (
          <div className="!mt-4 flex flex-wrap items-center gap-4 border border-gray-200 rounded-lg p-4">
            {preview.map((image, index) => (
              <div key={index} className="relative w-24 h-24">
                <CiCircleRemove
                  className="absolute top-0 right-0 text-white bg-red-500 rounded-full cursor-pointer z-10"
                  onClick={() => removeImage(image, index)}
                />
                <img
                  src={image}
                  alt="Preview"
                  className="w-full h-full object-cover rounded-md"
                />
              </div>
            ))}
          </div>
        )}

        <Button
          type="submit"
          variant="contained"
          startIcon={<AddIcon />}
          disabled={loading}
          sx={{
            bgcolor: '#2563EB',
            '&:hover': { bgcolor: '#1D4ED8' },
            py: 1.5,
            px: 3,
            fontWeight: 'bold',
            borderRadius: '8px',
            mt: 4,
          }}
        >
          {loading ? <CircularProgress size={24} /> : 'Add New Category'}
        </Button>
      </form>
    </section>
  );
};

export default AddCategoryPage;
