// import React, { useEffect, useState } from 'react'
// import CloudUploadIcon from '@mui/icons-material/CloudUpload';
// import { Button, TextField, Typography } from '@mui/material';
// import AddIcon from '@mui/icons-material/Add';
// import { deleteImages, editData, getData, postData, postImages } from '../utils/api';
// import CircularProgress from '@mui/material/CircularProgress';
// import { CiCircleRemove } from "react-icons/ci";
// import toast, { Toaster } from 'react-hot-toast';
// import { useNavigate, useParams } from 'react-router-dom';

// const EditCategoryPage = ({ onBackClick  }) => {
//   const {id} = useParams();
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
// const selectedImages = [];
// useEffect(()=>{
// getData(`/api/category/${id}`).then((res)=>{
//   formData.name = res?.data?.name
//   setPreview(res?.data?.images)
// })

// },[id])

// const onChangeFile = async (e, apiEndPoint) => {
//   try {
//     // setPreview([])
//    const files = e.target.files
//   setuploading(true)
// const formData1 = new FormData();

// for(var i = 0 ; i < files.length; i++){
//   if(files[i] &&  
//     (
//       files[i].type === 'image/jpeg' ||
//       files[i].type === 'image/jpg' ||
//       files[i].type === 'image/png' ||
//       files[i].type === 'image/webp' 
//     )){
//       const file = files[i];
//       selectedImages.push(file)
//       formData1.append('images', file)
      
//       postImages(apiEndPoint, formData1).then((res)=>{
//         setuploading(false)
//         // setPreview(res?.data?.images)
//         if (res?.data?.images?.length > 0) {
//               setPreview((prev) => [...prev, ...res.data.images]);
//             }
        
//       })
      
//     }else{
//       alertBox("error","please select a valid jpg & png image file ")
//       setuploading(false)
//       return false;
    
//     }
// }
//   } catch (error) {
//     console.log(error)
//   }
// }
  
  
//   const setPreviewFun = (previewArr) => {
//     setPreview(previewArr)
//     setFormData(()=>({
//       ...preview,
//       images:previewArr
//     }))
//   };
// const onChangeInput = (e) =>{
//     const {name , value} = e.target
//          setFormData((prev)=>{
//               return {
//                 ...prev,
//                 [name]: value
//               }
//             })
//             formData.images = preview
//           }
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
// const handleEditCategory = (categoryId) => {
//     navigate(`/editCategories/${categoryId}`);
//   };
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
// editData(`/api/category/${id}` , formData).then((res)=>{
//   console.log(res)


// setIsLoading(false)
// navigate("/categoriesSection")
// })

    


  
//    };

//   return (
//     <section className="bg-white shadow-md !p-6 rounded-lg w-full mx-auto">
//       <div className="flex justify-between items-center !mb-6">
//         <h3 className="text-2xl font-semibold text-gray-800">Add New Category</h3>
//         <Button
//           variant="outlined"
//           onClick={onBackClick}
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

//         {/* {categoryImage && (
//           <div className="!mt-4 flex items-center space-x-4 border border-gray-200 rounded-lg p-4">
//             <img
//               src={URL.createObjectURL(categoryImage)}
//               alt="Category Preview"
//               className="w-24 h-24 object-cover rounded-md"
//             />
//             <Typography variant="subtitle1">Selected file: {formData.name}</Typography>
//           </div>
//         )} */}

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
//           {loading === true ? <CircularProgress/> : "update  Category"}
//         </Button>
//       </form>
//     </section>
//   )
// }

// export default EditCategoryPage




import React, { useEffect, useState } from "react";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { Button, TextField, Typography } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import {
  deleteImages,
  editData,
  getData,
  postImages,
} from "../utils/api";
import CircularProgress from "@mui/material/CircularProgress";
import { CiCircleRemove } from "react-icons/ci";
import toast, { Toaster } from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";

const EditCategoryPage = ({ onBackClick }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const alertBox = (type, msg) => {
    if (type === "success") toast.success(msg);
    if (type === "error") toast.error(msg);
  };

  const [formData, setFormData] = useState({
    name: "",
    images: [],
  });

  const [preview, setPreview] = useState([]);
  const [loading, setIsLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    getData(`/api/category/${id}`).then((res) => {
      setFormData({
        name: res?.data?.name || "",
        images: res?.data?.images || [],
      });
      setPreview(res?.data?.images || []);
    });
  }, [id]);

  // ✅ Keep preview + formData.images in sync
  const updatePreview = (newImages) => {
    setPreview(newImages);
    setFormData((prev) => ({
      ...prev,
      images: newImages,
    }));
  };

  // ✅ File Upload
  const onChangeFile = async (e, apiEndPoint) => {
    try {
      const files = e.target.files;
      if (!files.length) return;
      setUploading(true);

      const formData1 = new FormData();
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        if (
          file &&
          ["image/jpeg", "image/jpg", "image/png", "image/webp"].includes(
            file.type
          )
        ) {
          formData1.append("images", file);
        } else {
          alertBox("error", "Please select a valid JPG, PNG, or WEBP file");
          setUploading(false);
          return;
        }
      }

      // ✅ Upload to API
      const res = await postImages(apiEndPoint, formData1);
      setUploading(false);

      if (res?.data?.images?.length > 0) {
        updatePreview((prev) => [...prev, ...res.data.images]);
      }
    } catch (error) {
      console.log("Image upload error:", error);
      setUploading(false);
    }
  };

  // ✅ Input change handler
  const onChangeInput = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
      images: preview, // always include current images
    }));
  };

  // ✅ Remove Image
  const removeImage = async (image, index) => {
    try {
      const res = await deleteImages(`/api/category/deleteImage?img=${image}`);
      if (res.data?.result?.result === "ok") {
        updatePreview(preview.filter((_, i) => i !== index));
      } else {
        alertBox("error", "Failed to delete image");
      }
    } catch (error) {
      console.error("Error deleting image:", error);
      alertBox("error", "Error deleting image");
    }
  };

  // ✅ Submit Handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    if (!formData.name.trim()) {
      alertBox("error", "Please enter category name");
      setIsLoading(false);
      return;
    }
    if (preview.length === 0) {
      alertBox("error", "Please select at least one image");
      setIsLoading(false);
      return;
    }

    try {
      await editData(`/api/category/${id}`, {
        ...formData,
        images: preview, // make sure latest preview is sent
      });
      alertBox("success", "Category updated successfully");
      navigate("/categoriesSection");
    } catch (error) {
      console.error("Error updating category:", error);
      alertBox("error", "Failed to update category");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="bg-white shadow-md !p-6 rounded-lg w-full mx-auto">
      <Toaster />
      <div className="flex justify-between items-center !mb-6">
        <h3 className="text-2xl font-semibold text-gray-800">
          Edit Category
        </h3>
        <Button
          variant="outlined"
          onClick={()=>{navigate("/categoriesSection")}}
          sx={{
            py: 1,
            px: 2,
            borderRadius: "8px",
            textTransform: "none",
          }}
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
          sx={{ borderRadius: "8px" }}
        />

        <Typography variant="body1" sx={{ mt: 2, mb: 1 }}>
          Category Image
        </Typography>

        {/* Upload Box */}
        <div className="flex items-center justify-center w-full md:w-[40%]">
          <label
            htmlFor="dropzone-file"
            className="flex flex-col items-center justify-center w-full h-40 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100"
          >
            <div className="flex flex-col items-center justify-center !pt-5 !pb-6">
              <CloudUploadIcon sx={{ fontSize: 40, color: "text.secondary" }} />
              <p className="!mb-2 text-sm text-gray-500">
                <span className="font-semibold">Click to upload</span> or drag
                and drop
              </p>
              <p className="text-xs text-gray-500">
                JPG, PNG, WEBP (MAX. 800x400px)
              </p>
            </div>
            <input
              id="dropzone-file"
              type="file"
              accept="image/*"
              className="hidden"
              multiple
              onChange={(e) =>
                onChangeFile(e, "/api/category/uploadCategoryImages")
              }
            />
          </label>
        </div>

        {/* Preview Images */}
        {preview.length > 0 && (
          <div className="!mt-4 flex flex-wrap gap-4 border border-gray-200 rounded-lg p-4">
            {preview.map((image, index) => (
              <span key={index} className="relative">
                <CiCircleRemove
                  className="bg-red-500 rounded-full text-white text-[18px] absolute -top-2 -right-2 cursor-pointer"
                  onClick={() => removeImage(image, index)}
                />
                <img
                  src={image}
                  alt="Category Preview"
                  className="w-24 h-24 object-cover rounded-md"
                />
              </span>
            ))}
          </div>
        )}

        {/* Submit Button */}
        <Button
          type="submit"
          variant="contained"
          startIcon={<AddIcon />}
          disabled={loading}
          sx={{
            bgcolor: "#2563EB",
            "&:hover": { bgcolor: "#1D4ED8" },
            py: 1.5,
            px: 3,
            fontWeight: "bold",
            borderRadius: "8px",
            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
            textTransform: "none",
            mt: 4,
          }}
        >
          {loading ? <CircularProgress size={24} /> : "Update Category"}
        </Button>
      </form>
    </section>
  );
};

export default EditCategoryPage;
