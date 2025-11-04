import React, { useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import { Button, Switch, FormControl, InputLabel,  TextField, Select, MenuItem,  Typography } from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { myContext } from "../../App";
import { deleteImages, postData, postImages } from "../../utils/api";
import { CiCircleRemove } from "react-icons/ci";
import CircularProgress from '@mui/material/CircularProgress';

const AddHomeBannerPage = () => {
  const [showBannerImagesToggle, setShowBannerImagesToggle] = useState(false);
const [formData , setFormData] = useState({ images:[], })
const [loading, setIsLoading] = useState(false);
const [preview,setPreview] =  useState([])
const [uploading, setuploading] = useState(false)
const [productCategory, setProductCategory] = useState("");
const [productSubCategory, setProductSubCategory] = useState("");
const [productThirdLevelCategory, setProductThirdLevelCategory] = useState("");
const selectedImages = [];
const context = useContext(myContext)
const navigate = useNavigate();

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
const handleChangeProCat = (e) => {
    const selectedId = e.target.value;
    setProductCategory(selectedId);
    setFormData((prev) => ({
      ...prev,
      catId: selectedId,
    }));
    setFormData((prev) => ({
      ...prev,
      category: selectedId,
    }));
  };
const selectCatByName = (name) =>
    setFormData((prev) => ({ ...prev, catName: name }));
 const handleChangeProSubCat = (e) => {
    const selectedId = e.target.value;
    setProductSubCategory(selectedId);
    setFormData((prev) => ({
      ...prev,
      subCatId: selectedId,
    }));
  };

  const selectSubCatByName = (name) =>
    setFormData((prev) => ({ ...prev, subCat: name }));

  const handleChangeProThirdCat = (e) => {
    const selectedId = e.target.value;
    setProductThirdLevelCategory(selectedId);
    setFormData((prev) => ({
      ...prev,
      thirdSubCatId: selectedId,
    }));
  };

  const selectThirdCatByName = (name) =>
    setFormData((prev) => ({ ...prev, thirdSubCat: name }));
  const handleSubmit = (e) => {
      e.preventDefault();
      setIsLoading(true);
  console.log("Submitting formData:", formData);
  
  if(preview?.length === 0){
         
      context?.alertBox("error", "please select image for category ")
      setIsLoading(false);
  
        return false
  
      }
      
  postData(`/api/banner/createBanner` , formData).then((res)=>{
    console.log(res)
  
  
  setIsLoading(false)
  
  navigate("/banners")
  })
  
      
  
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

//          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4 !mb-10">
         
                  
//           {/* ProCategory */}
//           <FormControl fullWidth variant="outlined" margin="normal" required>
//             <InputLabel>Product Category</InputLabel>
//             {
//               context?.catData?.length !== 0 && 
//               <Select
//               value={productCategory}
//               label="Product Category"
//               onChange={handleChangeProCat}
//               sx={{ borderRadius: '8px' }}
//             >
//               {context?.catData?.map((cat , index) => (
//                 <MenuItem onClick={()=>selectCatByName(cat?.name)} key={index} value={cat?._id}>{cat?.name}</MenuItem>
//               ))}
//             </Select>
//             }
            
//           </FormControl>
//           {/* proSubCategory */}
//           <FormControl fullWidth variant="outlined" margin="normal" >
//             <InputLabel>Product Sub Category</InputLabel>
//             { 
//             context?.catData?.children !== 0 && 
//             <Select
//               value={productSubCategory}
//               label="Product Sub Category"
//               onChange={handleChangeProSubCat}
//               sx={{ borderRadius: '8px' }}
//               // disabled={!productCategory}
//             >
//               {context?.catData?.map((cat, subIndex) => {                
//                  return(
//                   cat?.children?.map((subCat , index)=>(
//                 <MenuItem 
//                 onClick={()=>selectSubCatByName(subCat.name)}
//                 key={subIndex}
//                 value={subCat._id}
//                        >
//                     {subCat.name}
//                   </MenuItem>

//                   ))
//                 )
//                })}
//             </Select>
//             }
            
//           </FormControl>
//           {/* proThirdCategory */}
//           <FormControl fullWidth variant="outlined" margin="normal">
//             <InputLabel>Product Third Level Category</InputLabel>
//             { 
//             context?.catData?.children !== 0 && 
//             <Select
//               value={productThirdLevelCategory}
//               label="Product ThirdSub Category"
//               onChange={handleChangeProThirdCat}
//               sx={{ borderRadius: '8px' }}
//               // disabled={!productCategory}
//             >
//               {context?.catData?.map((cat, index) => {                
//                 return(
//                   cat?.children?.map((subCat , subIndex)=>{ 
//                     return(
//                        subCat?.children?.length !==0 && subCat?.children?.map((thirdCat , thirdIndex)=>(
//                         <MenuItem onClick={()=>selectThirdCatByName(thirdCat.name)} key={thirdIndex} value={thirdCat._id}>{thirdCat.name}</MenuItem>

//                        ))
//                     )

//               })
//                 )
//                })}
//             </Select>
//             }
            
//           </FormControl>
         
     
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
    <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-6 gap-3">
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

    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Toggle */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <Typography variant="body1">Banner Images</Typography>
        <Switch
          checked={showBannerImagesToggle}
          onChange={(e) => setShowBannerImagesToggle(e.target.checked)}
        />
      </div>

      {/* Category Fields */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Product Category */}
        <FormControl fullWidth variant="outlined" margin="normal" required>
          <InputLabel>Product Category</InputLabel>
          {context?.catData?.length > 0 && (
            <Select
              value={productCategory}
              label="Product Category"
              onChange={handleChangeProCat}
              sx={{ borderRadius: "8px" }}
            >
              {context.catData.map((cat, index) => (
                <MenuItem
                  onClick={() => selectCatByName(cat?.name)}
                  key={index}
                  value={cat?._id}
                >
                  {cat?.name}
                </MenuItem>
              ))}
            </Select>
          )}
        </FormControl>

        {/* Sub Category */}
        <FormControl fullWidth variant="outlined" margin="normal">
          <InputLabel>Product Sub Category</InputLabel>
          {context?.catData?.length > 0 && (
            <Select
              value={productSubCategory}
              label="Product Sub Category"
              onChange={handleChangeProSubCat}
              sx={{ borderRadius: "8px" }}
            >
              {context.catData.map((cat) =>
                cat?.children?.map((subCat, subIndex) => (
                  <MenuItem
                    key={subIndex}
                    value={subCat._id}
                    onClick={() => selectSubCatByName(subCat.name)}
                  >
                    {subCat.name}
                  </MenuItem>
                ))
              )}
            </Select>
          )}
        </FormControl>

        {/* Third Level Category */}
        <FormControl fullWidth variant="outlined" margin="normal">
          <InputLabel>Third Level Category</InputLabel>
          {context?.catData?.length > 0 && (
            <Select
              value={productThirdLevelCategory}
              label="Product Third Level Category"
              onChange={handleChangeProThirdCat}
              sx={{ borderRadius: "8px" }}
            >
              {context.catData.map((cat) =>
                cat?.children?.map((subCat) =>
                  subCat?.children?.map((thirdCat, thirdIndex) => (
                    <MenuItem
                      key={thirdIndex}
                      value={thirdCat._id}
                      onClick={() => selectThirdCatByName(thirdCat.name)}
                    >
                      {thirdCat.name}
                    </MenuItem>
                  ))
                )
              )}
            </Select>
          )}
        </FormControl>
      </div>

      {/* Image Upload */}
      <div className="flex flex-col items-center sm:items-start">
        <div className="flex items-center justify-center w-40 sm:w-48 h-40 sm:h-48 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 mb-6 transition">
          <label
            htmlFor="banner-image-upload"
            className="flex flex-col items-center justify-center w-full h-full"
          >
            <CloudUploadIcon sx={{ fontSize: 40, color: "text.secondary" }} />
            <p className="mt-2 text-sm text-gray-500">Upload Banner</p>
          </label>
          <input
            id="banner-image-upload"
            type="file"
            className="hidden"
            onChange={(e) => onChangeFile(e, "/api/banner/uploadBannerImages")}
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
                  alt="Banner Preview"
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
          {loading ? <CircularProgress size={24} /> : "ADD NEW BANNER"}
        </Button>
      </div>
    </form>
  </section>
);

};
 
export default AddHomeBannerPage;
