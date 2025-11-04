import React, { useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import { Button, Switch, TextField, Typography } from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { useNavigate, useParams } from "react-router-dom";
import { useContext } from "react";
import { myContext } from "../../App";
import { deleteImages, editData, getData, postData, postImages } from "../../utils/api";
import { CiCircleRemove } from "react-icons/ci";
import CircularProgress from '@mui/material/CircularProgress';
import { useEffect } from "react";

const EditHomeBanner = () => {

const { id } = useParams();
const [bannerImage, setBannerImage] = useState(null);
const [showBannerImagesToggle, setShowBannerImagesToggle] = useState(false);
const [formData , setFormData] = useState({ images:[], })
const [loading, setIsLoading] = useState(false);
const [preview,setPreview] =  useState([])
const [uploading, setuploading] = useState(false)
const selectedImages = [];
const context = useContext(myContext)
const navigate = useNavigate();
 useEffect(() => {
      getData(`/api/banner/${id}`).then((res) => {
        setFormData({
          images: res?.data?.images || [],
        });
        setPreview(res?.data?.images || []);
      });
    }, [id]);

const onChangeFile = async (e, apiEndPoint) => {
    try {
     const files = e.target.files
    setuploading(true)
  const formData1 = new FormData();
  
  for(var i = 0 ; i < files.length; i++){
    if(files[i] &&  
      (
        files[i].type === 'image/jpeg' ||
        files[i].type === 'image/jpg' ||
        files[i].type === 'image/png' ||
        files[i].type === 'image/webp' 
      )){
        const file = files[i];
        selectedImages.push(file)
        formData1.append('images', file)
        
        postImages(apiEndPoint, formData1).then((res)=>{
          setuploading(false)
          if (res?.data?.images?.length > 0) {
  setPreview((prev) => [...prev, ...res.data.images]);
  setFormData((prev) => ({
    ...prev,
    images: [...prev.images, ...res.data.images]
  }));
}
  })
        
      }else{
       context?.alertBox("error","please select a valid jpg & png image file ")
        setuploading(false)
        return false;
      
      }
  }
    } catch (error) {
      console.log(error)
    }
  }

const removeImage = async (image, index) => {
  try {
    //  First remove from Cloudinary
    const res = await deleteImages(`/api/banner/deleteImage?img=${image}`);
    console.log(res.data);

    if (res.data?.result?.result === "ok") {
      setPreview((prev) => prev.filter((_, i) => i !== index));

      setFormData((prev) => ({
        ...prev,
        images: prev.images.filter((_, i) => i !== index),
      }));
    } else {
      console.warn("Failed to delete image:", res.data);
    }
  } catch (error) {
    console.error("Error deleting image:", error);
  }
};

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setBannerImage(e.target.files[0]);
    }
  };

 const handleSubmit = async (e) => {
       e.preventDefault();
       setIsLoading(true);
   
        
       if (preview.length === 0) {
         alertBox("error", "Please select at least one image");
         setIsLoading(false);
         return;
       }
   
       try {
         await editData(`/api/banner/${id}`, {
           ...formData,
           images: preview, // make sure latest preview is sent
         });
         context.alertBox("success", "Category updated successfully");
         navigate("/banners");
       } catch (error) {
         console.error("Error updating category:", error);
         context.alertBox("error", "Failed to update category");
       } finally {
         setIsLoading(false);
       }
     };
//   return (
//     <section className="bg-white shadow-md !p-6 rounded-lg w-full mx-auto">
//       <div className="flex justify-between items-center !mb-6">
//         <h3 className="text-2xl font-semibold text-gray-800">Add New Banner</h3>
//         <Button
//           variant="outlined"
//           onClick={() => navigate("/banners")}  
//           sx={{
//             py: 1,
//             px: 2,
//             borderRadius: "8px",
//             textTransform: "none",
//           }}
//         >
//           Back to List
//         </Button>
//       </div>

//       <form onSubmit={handleSubmit}>
//         {/* Toggle */}
//         <div className="flex justify-between items-center mb-4">
//           <Typography variant="body1">Banner Images</Typography>
//           <Switch
//             checked={showBannerImagesToggle}
//             onChange={(e) => setShowBannerImagesToggle(e.target.checked)}
//           />
//         </div>

//         {/* Image Upload */}
//         <div className="flex items-center justify-center w-48 h-48 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 mb-6">
//           <label
//             htmlFor="banner-image-upload"
//             className="flex flex-col items-center justify-center w-full h-full"
//           >
//             <CloudUploadIcon sx={{ fontSize: 40, color: "text.secondary" }} />
//             <p className="mt-2 text-sm text-gray-500">Image Upload</p>
//           </label>
//           <input
//             id="banner-image-upload"
//             type="file"
//             className="hidden"
//             onChange={(e)=>{
//               onChangeFile(e, "/api/banner/uploadBannerImages")
//             }}
//             multiple
//             name="images"
//             setPreview={setPreview}
//           />
//         </div>


//  <div className="mt-4 p-4 border border-gray-200 rounded-lg">
//                   {
//                        preview?.length > 0 && preview?.map((image, index)=>{
//                            return(
       
                             
//                                 <span className="relative flex gap-1" key={index}>
//                                  <CiCircleRemove className=' bg-[red] rounded-full text-white text-[18px] absolute  bottom-21 left-41' 
//                                 onClick={()=>{removeImage(image , index)}}
//                                 />
//                                 <img
//                                  src={image}
//                                 alt="Category Preview"
//                                 className="w-44 h-24 object-cover rounded-md"
//                               />
//                                 </span>
                  
//                             )
//                           })
//                          }
//                  </div>
       

       

//         {/* Submit */}
//         <Button
//           type="submit"
//           variant="contained"
//           startIcon={<AddIcon />}
//           sx={{
//             bgcolor: "#2563EB",
//             "&:hover": {
//               bgcolor: "#1D4ED8",
//             },
//             py: 1.5,
//             px: 3,
//             fontWeight: "bold",
//             borderRadius: "8px",
//             boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
//             textTransform: "none",
//             mt: 4,
//           }}
//         >
//           {loading === true ? <CircularProgress/> : "ADD NEW BANNER "}
          
//         </Button>
//       </form>
//     </section>
//   );
return (
  <section className="bg-white shadow-md p-4 sm:p-6 rounded-lg w-full mx-auto">
    {/* Header */}
    <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 mb-6">
      <h3 className="text-xl sm:text-2xl font-semibold text-gray-800 text-center sm:text-left">
        Add New Banner
      </h3>
      <Button
        variant="outlined"
        onClick={() => navigate("/banners")}
        sx={{
          py: 1,
          px: 2,
          borderRadius: "8px",
          textTransform: "none",
          width: { xs: "100%", sm: "auto" },
        }}
      >
        Back to List
      </Button>
    </div>

    <form onSubmit={handleSubmit}>
      {/* Toggle */}
      <div className="flex justify-between items-center mb-4">
        <Typography variant="body1">Banner Images</Typography>
        <Switch
          checked={showBannerImagesToggle}
          onChange={(e) => setShowBannerImagesToggle(e.target.checked)}
        />
      </div>

      {/* Image Upload */}
      <div className="flex flex-col sm:flex-row items-center justify-center w-full sm:w-48 h-48 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 mb-6 mx-auto">
        <label
          htmlFor="banner-image-upload"
          className="flex flex-col items-center justify-center w-full h-full text-center"
        >
          <CloudUploadIcon sx={{ fontSize: 40, color: "text.secondary" }} />
          <p className="mt-2 text-sm text-gray-500">Image Upload</p>
        </label>
        <input
          id="banner-image-upload"
          type="file"
          className="hidden"
          onChange={(e) => {
            onChangeFile(e, "/api/banner/uploadBannerImages");
          }}
          multiple
          name="images"
          setPreview={setPreview}
        />
      </div>

      {/* Preview Images */}
      <div className="mt-4 p-4 border border-gray-200 rounded-lg">
        {preview?.length > 0 ? (
          <div className="flex flex-wrap gap-4 justify-center sm:justify-start">
            {preview.map((image, index) => (
              <div
                key={index}
                className="relative w-40 sm:w-44 h-24 rounded-md overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => removeImage(image, index)}
                  className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                >
                  <CiCircleRemove className="text-[18px]" />
                </button>
                <img
                  src={image}
                  alt="Banner Preview"
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center">No images selected yet</p>
        )}
      </div>

      {/* Submit */}
      <Button
        type="submit"
        variant="contained"
        startIcon={<AddIcon />}
        sx={{
          bgcolor: "#2563EB",
          "&:hover": {
            bgcolor: "#1D4ED8",
          },
          py: 1.5,
          px: 3,
          fontWeight: "bold",
          borderRadius: "8px",
          boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
          textTransform: "none",
          mt: 4,
          width: { xs: "100%", sm: "auto" },
        }}
      >
        {loading === true ? <CircularProgress size={24} /> : "ADD NEW BANNER"}
      </Button>
    </form>
  </section>
);


};
 
export default EditHomeBanner;
