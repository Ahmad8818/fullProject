import React, { useState,useEffect  } from "react";
import AddIcon from "@mui/icons-material/Add";
import { Button, Switch, FormControl, InputLabel,  TextField, Select, MenuItem,  Typography } from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { useNavigate, useParams } from "react-router-dom";
import { useContext } from "react";
import { myContext } from "../../App";
import { deleteImages, editData, getData, postData, postImages } from "../../utils/api";
import { CiCircleRemove } from "react-icons/ci";
import CircularProgress from '@mui/material/CircularProgress';

const EditHomeBannerV2 = () => {
  const {id} = useParams()
const [showBannerImagesToggle, setShowBannerImagesToggle] = useState(false);
const [loading, setIsLoading] = useState(false);
const [preview,setPreview] =  useState([])
const [uploading, setuploading] = useState(false)
const [productCategory, setProductCategory] = useState("");
const [productSubCategory, setProductSubCategory] = useState("");
const [productThirdLevelCategory, setProductThirdLevelCategory] = useState("");
  const [alignInfo, setAlignInfo] = useState([]);

const selectedImages = [];
const context = useContext(myContext)
const navigate = useNavigate();
const [formData , setFormData] = useState({
  images:[],
  catId: "",
  subCatId: "",
  thirdSubCatId: "",
  bannerTitle:"",
  price:"",
  alignInfo:[]
  
  })
  useEffect(() => {
  getData(`/api/bannerV1/${id}`).then((res) => {
    const data = res?.data || {};

    console.log("Fetched BannerV1 data:", data);

    // Set main form data
    setFormData({
      images: data?.images || [],
      catId: data?.catId || "",
      subCatId: data?.subCatId || "",
      thirdSubCatId: data?.thirdSubCatId || "",
      bannerTitle: data?.bannerTitle || "",
      price: data?.price || "",
      alignInfo: Array.isArray(data?.alignInfo) ? data.alignInfo : [data.alignInfo],
    });

    // Sync state for selects & preview
    setPreview(data?.images || []);
    setProductCategory(data?.catId || "");
    setProductSubCategory(data?.subCatId || "");
    setProductThirdLevelCategory(data?.thirdSubCatId || "");
    setAlignInfo(Array.isArray(data?.alignInfo) ? data.alignInfo : [data.alignInfo]);
  });
}, [id]);

  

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
    const res = await deleteImages(`/api/bannerV1/deleteImageV1?img=${image}`);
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

 const handleChangeProSubCat = (e) => {
    const selectedId = e.target.value;
    setProductSubCategory(selectedId);
    setFormData((prev) => ({
      ...prev,
      subCatId: selectedId,
    }));
  };

  
  const handleChangeProThirdCat = (e) => {
    const selectedId = e.target.value;
    setProductThirdLevelCategory(selectedId);
    setFormData((prev) => ({
      ...prev,
      thirdSubCatId: selectedId,
    }));
  };

  

const handleChangeAlignInfo = (event) => {
    const {
      target: { value },
    } = event;
    const selected = typeof value === "string" ? value.split(",") : value;
    setAlignInfo(selected);
    setFormData((prev) => ({
      ...prev,
      alignInfo: selected,
    }));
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
         await editData(`/api/bannerV1/${id}`, {
           ...formData,
           images: preview, // make sure latest preview is sent
         });
         context.alertBox("success", "Category updated successfully");
         navigate("/bannersV2");
       } catch (error) {
         console.error("Error updating category:", error);
         context.alertBox("error", "Failed to update category");
       } finally {
         setIsLoading(false);
       }
     };
  const align = ["left" , "right"];

//   return (
//     <section className="bg-white shadow-md !p-6 rounded-lg w-full mx-auto">
//       <div className="flex justify-between items-center !mb-6">
//         <h3 className="text-2xl font-semibold text-gray-800">Add New Banner</h3>
//         <Button
//           variant="outlined"
//           onClick={() => navigate("/banners")} // ✅ navigate instead of onBackClick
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
//           <TextField
//                     fullWidth
//                     label="Banner Title"
//                     variant="outlined"
//                     margin="normal"
//                     name='bannerTitle'
//                     value={formData.bannerTitle}
//                     onChange={onChangeInput}
//                     required
//                     sx={{ borderRadius: '8px' }}
//                   />
                  
//           {/* ProCategory */}
//           <FormControl fullWidth variant="outlined" margin="normal" required>
//             <InputLabel>Product Category</InputLabel>
//             {
//               context?.catData?.length !== 0 && 
//               <Select
//               value={String(productCategory)}
//               label="Product Category"
//               onChange={handleChangeProCat}
//               sx={{ borderRadius: '8px' }}
//             >
//               {context?.catData?.map((cat , index) => (
//                 <MenuItem
//                 //  onClick={()=>selectCatByName(cat?.name)}
//                   key={index} value={cat?._id}>{cat?.name}</MenuItem>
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
//                value={String(productSubCategory)}
//               label="Product Sub Category"
//               onChange={handleChangeProSubCat}
//               sx={{ borderRadius: '8px' }}
//               // disabled={!productCategory}
//             >
//               {context?.catData?.map((cat, subIndex) => {                
//                  return(
//                   cat?.children?.map((subCat , index)=>(
//                 <MenuItem 
//                 // onClick={()=>selectSubCatByName(subCat.name)}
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
//               value={String(productThirdLevelCategory)}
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
//                         <MenuItem 
//                         // onClick={()=>selectThirdCatByName(thirdCat.name)}
//                          key={thirdIndex} value={thirdCat._id}>{thirdCat.name}</MenuItem>

//                        ))
//                     )

//               })
//                 )
//                })}
//             </Select>
//             }
            
//           </FormControl>
//           <TextField
//             label="Product Price"
//             variant="outlined"
//             type="number"
//             name='price'
//           value={formData.price}
//           onChange={onChangeInput}
//             margin="normal"
//             required
//             sx={{ borderRadius: '8px' }}
//           />
//          <FormControl fullWidth variant="outlined" margin="normal">
//                      <InputLabel>Align Info</InputLabel>
                     
//                      <Select
//                        value={alignInfo[0] || ""}  
//                        label="Product RAMS"
//                        onChange={handleChangeAlignInfo}
//                        sx={{ borderRadius: '8px' }}
//                      >
         
//                        {align.map((align , ind) => (
//                          <MenuItem key={ind} value={align}>{align}</MenuItem>
//                        ))}
//                      </Select>
//                    </FormControl>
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
//               onChangeFile(e, "/api/bannerV1/uploadBannerImagesV1")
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
  <section className="bg-white shadow-md p-4 sm:p-6 rounded-lg w-full max-w-7xl mx-auto">
    {/* Header */}
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6">
      <h3 className="text-xl sm:text-2xl font-semibold text-gray-800">
        Add New Banner
      </h3>

      <Button
        variant="outlined"
        onClick={() => navigate("/bannersV2")}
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
        <Typography variant="body1">Banner Images</Typography>
        <Switch
          checked={showBannerImagesToggle}
          onChange={(e) => setShowBannerImagesToggle(e.target.checked)}
        />
      </div>

      {/* Form Fields */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-4 mb-10">
        {/* Banner Title */}
        <TextField
          fullWidth
          label="Banner Title"
          variant="outlined"
          margin="normal"
          name="bannerTitle"
          value={formData.bannerTitle}
          onChange={onChangeInput}
          required
          sx={{ borderRadius: "8px" }}
        />

        {/* Product Category */}
        <FormControl fullWidth variant="outlined" margin="normal" required>
          <InputLabel>Product Category</InputLabel>
          {context?.catData?.length !== 0 && (
            <Select
              value={String(productCategory)}
              label="Product Category"
              onChange={handleChangeProCat}
              sx={{ borderRadius: "8px" }}
            >
              {context?.catData?.map((cat, index) => (
                <MenuItem key={index} value={cat?._id}>
                  {cat?.name}
                </MenuItem>
              ))}
            </Select>
          )}
        </FormControl>

        {/* Product Sub Category */}
        <FormControl fullWidth variant="outlined" margin="normal">
          <InputLabel>Product Sub Category</InputLabel>
          <Select
            value={String(productSubCategory)}
            label="Product Sub Category"
            onChange={handleChangeProSubCat}
            sx={{ borderRadius: "8px" }}
            disabled={!productCategory}
          >
            {context?.catData?.flatMap((cat) =>
              cat?.children?.map((subCat, index) => (
                <MenuItem key={index} value={subCat._id}>
                  {subCat.name}
                </MenuItem>
              ))
            )}
          </Select>
        </FormControl>

        {/* Third Level Category */}
        <FormControl fullWidth variant="outlined" margin="normal">
          <InputLabel>Product Third Level Category</InputLabel>
          <Select
            value={String(productThirdLevelCategory)}
            label="Product ThirdSub Category"
            onChange={handleChangeProThirdCat}
            sx={{ borderRadius: "8px" }}
            disabled={!productSubCategory}
          >
            {context?.catData?.flatMap((cat) =>
              cat?.children?.flatMap((subCat) =>
                subCat?.children?.map((thirdCat, index) => (
                  <MenuItem key={index} value={thirdCat._id}>
                    {thirdCat.name}
                  </MenuItem>
                ))
              )
            )}
          </Select>
        </FormControl>

        {/* Price */}
        <TextField
          label="Product Price"
          variant="outlined"
          type="number"
          name="price"
          value={formData.price}
          onChange={onChangeInput}
          margin="normal"
          required
          sx={{ borderRadius: "8px" }}
        />

        {/* Align Info */}
        <FormControl fullWidth variant="outlined" margin="normal">
          <InputLabel>Align Info</InputLabel>
          <Select
            value={alignInfo[0] || ""}
            label="Align Info"
            onChange={handleChangeAlignInfo}
            sx={{ borderRadius: "8px" }}
          >
            {align.map((item, ind) => (
              <MenuItem key={ind} value={item}>
                {item}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </div>

      {/* Image Upload */}
      <div className="flex flex-col items-center justify-center w-full sm:w-60 h-48 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 mb-6">
        <label
          htmlFor="banner-image-upload"
          className="flex flex-col items-center justify-center w-full h-full"
        >
          <CloudUploadIcon sx={{ fontSize: 40, color: "text.secondary" }} />
          <p className="mt-2 text-sm text-gray-500">Upload Images</p>
        </label>
        <input
          id="banner-image-upload"
          type="file"
          className="hidden"
          onChange={(e) => onChangeFile(e, "/api/bannerV1/uploadBannerImagesV1")}
          multiple
          name="images"
        />
      </div>

      {/* Image Previews */}
      <div className="mt-4 p-4 border border-gray-200 rounded-lg grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {preview?.length > 0 &&
          preview.map((image, index) => (
            <div key={index} className="relative group">
              <img
                src={image}
                alt="Preview"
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

      {/* Submit */}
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
          {loading ? <CircularProgress size={24} color="inherit" /> : "Add New Banner"}
        </Button>
      </div>
    </form>
  </section>
);


};
 
export default EditHomeBannerV2;
