import React, { useContext, useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import { Button, Switch, TextField, Typography } from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { useNavigate } from "react-router-dom";
import CircularProgress from '@mui/material/CircularProgress';
import { deleteImages, postData, postImages } from "../../utils/api";
import { CiCircleRemove } from "react-icons/ci";
import { myContext } from "../../App";

const AddHomeSlide = () => {
  const [showBannerImagesToggle, setShowBannerImagesToggle] = useState(false);
const [formData , setFormData] = useState({ images:[],  })
  const [loading, setIsLoading] = useState(false);
    const [preview,setPreview] =  useState([])
  const [uploading, setuploading] = useState(false)
  const selectedImages = [];
  const navigate = useNavigate();
const context = useContext(myContext)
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

          // if (res?.data?.images?.length > 0) {
          //       setPreview((prev) => [...prev, ...res.data.images]);
          //     }
          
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
 const setPreviewFun = (previewArr) => {
    setPreview(previewArr)
    setFormData((prev) => ({
    ...prev,
    images: previewArr
  }));
  };

 


  
const removeImage = async (image, index) => {
  try {
    //  First remove from Cloudinary
    const res = await deleteImages(`/api/slide/deleteImage?img=${image}`);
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
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
console.log("Submitting formData:", formData);

if(preview?.length === 0){
       
    context?.alertBox("error", "please select image for category ")
    setIsLoading(false);

      return false

    }
    
postData(`/api/slide/createSlider` , formData).then((res)=>{
  console.log(res)


setIsLoading(false)

navigate("/slides")
})

    

  };

  // return (
  //   <section className="bg-white shadow-md !p-6 rounded-lg w-full mx-auto">
  //     <div className="flex justify-between items-center !mb-6">
  //       <h3 className="text-2xl font-semibold text-gray-800">Add New Slide</h3>
  //       <Button
  //         variant="outlined"
  //         onClick={() => navigate("/slides")} 
  //         sx={{
  //           py: 1,
  //           px: 2,
  //           borderRadius: "8px",
  //           textTransform: "none",
  //         }}
  //       >
  //         Back to List
  //       </Button>
  //     </div>

  //     <form onSubmit={handleSubmit}>
  //       {/* Toggle */}
  //       <div className="flex justify-between items-center mb-4">
  //         <Typography variant="body1">Slide Images</Typography>
  //         <Switch
  //           checked={showBannerImagesToggle}
  //           onChange={(e) => setShowBannerImagesToggle(e.target.checked)}
  //         />
  //       </div>

  //       {/* Image Upload */}
  //       <div className="flex items-center justify-center w-48 h-48 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 mb-6">
  //         <label
  //           htmlFor="banner-image-upload"
  //           className="flex flex-col items-center justify-center w-full h-full"
  //         >
  //           <CloudUploadIcon sx={{ fontSize: 40, color: "text.secondary" }} />
  //           <p className="mt-2 text-sm text-gray-500">Image Upload</p>
  //         </label>
  //         <input
  //           id="banner-image-upload"
  //           type="file"
  //           className="hidden"
  //           onChange={(e)=>{
  //             onChangeFile(e, "/api/slide/uploadSliderImages")
  //           }}
  //           multiple
  //           name="images"
  //           setPreview={setPreview}
  //         />
  //       </div>

  //       {/* Preview Selected Image */}
  //         <div className="mt-4 p-4 border border-gray-200 rounded-lg">
  //          {
  //               preview?.length > 0 && preview?.map((image, index)=>{
  //                   return(

                      
  //                        <span className="relative flex gap-1" key={index}>
  //                         <CiCircleRemove className=' bg-[red] rounded-full text-white text-[18px] absolute  bottom-21 left-21' 
  //                        onClick={()=>{removeImage(image , index)}}
  //                        />
  //                        <img
  //                         src={image}
  //                        alt="Category Preview"
  //                        className="w-24 h-24 object-cover rounded-md"
  //                      />
  //                        </span>
           
  //                    )
  //                  })
  //                 }
  //         </div>
        

        

  //       {/* Submit */}
  //       <Button
  //         type="submit"
  //         variant="contained"
  //         startIcon={<AddIcon />}
  //         sx={{
  //           bgcolor: "#2563EB",
  //           "&:hover": {
  //             bgcolor: "#1D4ED8",
  //           },
  //           py: 1.5,
  //           px: 3,
  //           fontWeight: "bold",
  //           borderRadius: "8px",
  //           boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
  //           textTransform: "none",
  //           mt: 4,
  //         }}
  //       >
  //         {loading === true ? <CircularProgress/> : "ADD NEW Slide "}
          
  //       </Button>
  //     </form>
  //   </section>
  // );

return (
  <section className="bg-white shadow-md p-4 sm:p-6 rounded-lg w-full max-w-4xl mx-auto">
    {/* Header */}
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6">
      <h3 className="text-xl sm:text-2xl font-semibold text-gray-800">
        Add New Slide
      </h3>
      <Button
        variant="outlined"
        onClick={() => navigate("/slides")}
        sx={{
          py: 1,
          px: 2,
          borderRadius: "8px",
          textTransform: "none",
          fontWeight: 600,
        }}
      >
        Back to List
      </Button>
    </div>

    <form onSubmit={handleSubmit}>
      {/* Toggle */}
      <div className="flex justify-between items-center mb-4">
        <Typography variant="body1">Slide Images</Typography>
        <Switch
          checked={showBannerImagesToggle}
          onChange={(e) => setShowBannerImagesToggle(e.target.checked)}
        />
      </div>

      {/* Image Upload */}
      <div className="flex flex-col sm:flex-row items-center justify-center w-full sm:w-60 h-48 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 mb-6">
        <label
          htmlFor="banner-image-upload"
          className="flex flex-col items-center justify-center w-full h-full text-center"
        >
          <CloudUploadIcon sx={{ fontSize: 40, color: "text.secondary" }} />
          <p className="mt-2 text-sm text-gray-500">Click to Upload Images</p>
        </label>
        <input
          id="banner-image-upload"
          type="file"
          className="hidden"
          onChange={(e) => onChangeFile(e, "/api/slide/uploadSliderImages")}
          multiple
          name="images"
        />
      </div>

      {/* Preview Selected Images */}
      {preview?.length > 0 && (
        <div className="mt-4 p-4 border border-gray-200 rounded-lg grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {preview.map((image, index) => (
            <div key={index} className="relative group">
              <img
                src={image}
                alt="Slide Preview"
                className="w-full h-28 sm:h-32 object-cover rounded-md"
              />
              <button
                type="button"
                onClick={() => removeImage(image, index)}
                className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition"
              >
                <CiCircleRemove size={18} />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Submit Button */}
      <div className="flex justify-end mt-6">
        <Button
          type="submit"
          variant="contained"
          startIcon={<AddIcon />}
          sx={{
            bgcolor: "#2563EB",
            "&:hover": { bgcolor: "#1D4ED8" },
            py: 1.5,
            px: 3,
            fontWeight: "bold",
            borderRadius: "8px",
            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
            textTransform: "none",
          }}
        >
          {loading ? <CircularProgress size={24} color="inherit" /> : "Add New Slide"}
        </Button>
      </div>
    </form>
  </section>
);

};

export default AddHomeSlide;
