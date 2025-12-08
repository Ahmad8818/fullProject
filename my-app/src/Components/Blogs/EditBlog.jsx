import React, { useEffect, useState } from 'react';
import { DefaultEditor } from 'react-simple-wysiwyg';
import { useNavigate, useParams } from 'react-router-dom';
import { useContext } from 'react';
import { myContext } from '../../App';
import { CiCircleRemove } from "react-icons/ci";
import CircularProgress from '@mui/material/CircularProgress';
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { Button, Switch,   TextField,   Typography } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { deleteImages, editData, getData, postData, postImages } from '../../utils/api';


const EditBlog = () => {
   const {id} = useParams()
    const [showBannerImagesToggle, setShowBannerImagesToggle] = useState(false);
    const [loading, setIsLoading] = useState(false);
    const [preview,setPreview] =  useState([])
    const [uploading, setuploading] = useState(false)
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [imageFile, setImageFile] = useState(null);
const context = useContext(myContext)
const navigate = useNavigate();
const selectedImages = [];

const [formData , setFormData] = useState({
  images:[],
  title:"",
  description:""
  
  })
  //todo:test
  useEffect(() => {
  const fetchBlog = async () => {
    try {
      const res = await getData(`/api/blog/${id}`);
      const data = res?.data || {};

      setFormData({
        images: data?.images || [],
        title: data?.title || "",
        description: data?.description || "",
      });

      setPreview(data?.images || []);
    } catch (error) {
      console.error("Error fetching blog data:", error);
      context?.alertBox("error", "Failed to load blog data");
    }
  };

  fetchBlog();
}, [id]);
//   useEffect(()=>{
//   getData(`/api/blog/${id}`).then((res)=>{
//     const data = res?.data || {};
// setFormData({
//       images: data?.images || [],
//       title: data?.title || "",
//       description:data?.description,
//     });
//     setPreview(data?.images || []);

//     })
//   },[id])
  const onChangeInput = (e) => {
      const { name, value } = e.target;
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    };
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
      const res = await deleteImages(`/api/blog/deleteImage?img=${image}`);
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
            //  <DefaultEditor value={html} onChange={onchangeDescription} />


const onchangeDescription = (e) => {
  setFormData((prev) => ({
    ...prev,
    description: e.target.value,
  }));
};
//todo:test


const handleSubmit = async (e) => {
  e.preventDefault();
  setIsLoading(true);

  try {
    console.log("Submitting formData:", formData);

    if (!preview?.length) {
      context?.alertBox("error", "Please select at least one image for the blog");
      return;
    }

    await editData(`/api/blog/${id}`, formData);
    context?.alertBox("success", "Blog updated successfully");
    navigate("/blogs");
  } catch (error) {
    console.error("Error updating blog:", error);
    context?.alertBox("error", "Failed to update blog");
  } finally {
    setIsLoading(false);
  }
};

  // const handleSubmit = (e) => {
  //       e.preventDefault();
  //       setIsLoading(true);
  //   console.log("Submitting formData:", formData);
    
  //   if(preview?.length === 0){
           
  //       context?.alertBox("error", "please select image for category ")
  //       setIsLoading(false);
    
  //         return false
    
  //       }
        
  //   editData(`/api/blog/${id}` , formData).then((res)=>{
  //     console.log(res)
    
    
  //   setIsLoading(false)
    
  //   navigate("/blogs")
  //   })
    
        
    
  //     };
 
return (
  <section className="bg-white shadow-md p-4 sm:p-6 rounded-lg w-full mx-auto">
    {/* Header */}
    <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-6 gap-3">
      <h3 className="text-xl sm:text-2xl font-semibold text-gray-800 text-center sm:text-left">
        Add New Banner
      </h3>
      <Button
        variant="outlined"
        onClick={() => navigate("/blogs")}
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

    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Toggle */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
        <Typography variant="body1">Banner Images</Typography>
        <Switch
          checked={showBannerImagesToggle}
          onChange={(e) => setShowBannerImagesToggle(e.target.checked)}
        />
      </div>

      {/* Title Field */}
      <div className="flex flex-col gap-4 mt-4">
        <TextField
          fullWidth
          label="Blog Title"
          variant="outlined"
          margin="normal"
          name="title"
          value={formData.title}
          onChange={onChangeInput}
          required
          sx={{ borderRadius: "8px" }}
        />
      </div>

      {/* Description */}
      <div className="mb-10 w-full">
        <DefaultEditor
          value={formData?.description}
          onChange={onchangeDescription}
          style={{
            height: "300px",
            width: "100%",
          }}
        />
      </div>

      {/* Image Upload */}
      <div className="flex flex-col items-center sm:items-start">
        <div className="flex items-center justify-center w-40 sm:w-48 h-40 sm:h-48 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 mb-6">
          <label
            htmlFor="blog-image-upload"
            className="flex flex-col items-center justify-center w-full h-full"
          >
            <CloudUploadIcon sx={{ fontSize: 40, color: "text.secondary" }} />
            <p className="mt-2 text-sm text-gray-500">Image Upload</p>
          </label>
          <input
            id="blog-image-upload"
            type="file"
            className="hidden"
            onChange={(e) => {
              onChangeFile(e, "/api/blog/uploadBlogImages");
            }}
            multiple
            name="images"
            setPreview={setPreview}
          />
        </div>

        {/* Preview Images */}
        <div className="mt-2 p-4 border border-gray-200 rounded-lg grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 w-full">
          {preview?.length > 0 &&
            preview.map((image, index) => (
              <div key={index} className="relative group">
                <button
                  type="button"
                  onClick={() => removeImage(image, index)}
                  className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full p-1 hover:bg-red-700 transition"
                >
                  <CiCircleRemove className="text-[16px]" />
                </button>
                <img
                  src={image}
                  alt="Preview"
                  className="w-full h-24 object-cover rounded-md"
                />
              </div>
            ))}
        </div>
      </div>

      {/* Submit */}
      <div className="flex justify-center sm:justify-start">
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
            width: { xs: "100%", sm: "auto" },
          }}
        >
          {loading ? <CircularProgress size={24} /> : "EDIT BANNER"}
        </Button>
      </div>
    </form>
  </section>
);

};

export default EditBlog;