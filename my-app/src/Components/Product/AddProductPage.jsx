// import React, { useContext, useState } from "react";
// import AddIcon from "@mui/icons-material/Add";
// import {
//   Button,
//   FormControl,
//   InputLabel,
//   MenuItem,
//   Rating,
//   Select,
//   Switch,
//   TextField,
//   Typography,
// } from "@mui/material";
// import CloudUploadIcon from "@mui/icons-material/CloudUpload";
// import { myContext } from "../../App";
// import { deleteImages, getData, postData, postImages } from "../../utils/api";
// import { CiCircleRemove } from "react-icons/ci";
// import { useNavigate } from "react-router-dom";
// import CircularProgress from '@mui/material/CircularProgress';
// import { useEffect } from "react";

// const AddProductPage = ({ onBackClick }) => {
//   const context = useContext(myContext);
//   const navigate = useNavigate();

//   const [preview, setPreview] = useState([]);
//   const [bannerPreview, setBannerPreview] = useState([]);
//   const [uploading, setUploading] = useState(false);
//   const [productRams, setProductRams] = useState([]);
//   const [productWeight, setProductWeight] = useState([]);
//   const [productSize, setProductSize] = useState([]);
//   const [productCategory, setProductCategory] = useState("");
//   const [productSubCategory, setProductSubCategory] = useState("");
//   const [productThirdLevelCategory, setProductThirdLevelCategory] = useState("");
//   const [isFeatured, setIsFeatured] = useState(false);
//    const [productImage, setProductImage] = useState(null);
//   const [isLoading, setIsLoading] = useState(false);
//   const [ramsData, setRamsData] = useState([]);
//   const [weightData, setWeightData] = useState([]);
//   const [showBannerImagesToggle, setShowBannerImagesToggle] = useState(false);

//   const [formData, setFormData] = useState({
//     name: "",
//     description: "",
//     images: [],
//     bannerImages:[],
//     bannerTitle:"",
//     brand: "",
//     price: "",
//     oldPrice: "",
//     category:"",
//     catName: "",
//     catId: "",
//     subCat: "",
//     subCatId: "",
//     thirdSubCat: "",
//     thirdSubCatId: "",
//     countInStock: "",
//     rating: "",
//     isFeatured: false,
//     discount: "",
//     proCatRam: [],
//     size: [],
//     productWeight: [],
//     isFeaturedBanner: false
//   });

 
// const onChangeInput = (e) => {
//   const { name, value } = e.target;

//   setFormData((prev) => {
//     // Update the state first
//     const updatedData = { ...prev, [name]: value };

//     // Parse price and oldPrice as numbers
//     const price = parseFloat(updatedData.price);
//     const oldPrice = parseFloat(updatedData.oldPrice);

//     // Reset discount and error by default
//     updatedData.discount = "";
//     updatedData.error = "";

//     // Only calculate if both are valid numbers
//     if (!isNaN(price) && !isNaN(oldPrice) && oldPrice > 0) {
//       if (price > oldPrice) {
//         updatedData.error = "Price cannot be greater than old price";
//       } else {
//         // price <= oldPrice
//         const discount = ((oldPrice - price) / oldPrice) * 100;
//         updatedData.discount = Math.round(discount);
//       }
//     }

//     return updatedData;
//   });
// };
//   const handleChangeProCat = (e) => {
//     const selectedId = e.target.value;
//     setProductCategory(selectedId);
//     setFormData((prev) => ({
//       ...prev,
//       catId: selectedId,
//     }));
//     setFormData((prev) => ({
//       ...prev,
//       category: selectedId,
//     }));
//   };
//   //todo:test
//   const getAllProductRam = async () => {
//   try {
//     const res = await getData(`/api/product/getAllProRam/get`);
//     setRamsData(res?.productRams || []);
//     console.log("Product RAM data:", res);
//   } catch (error) {
//     console.error("Error fetching product RAM data:", error);
//     context?.alertBox("error", "Failed to fetch RAM data");
//   }
// };

// const getAllProductWeight = async () => {
//   try {
//     const res = await getData(`/api/product/getAllProWeight/get`);
//     setWeightData(res?.productWeight || []);
//     console.log("Product weight data:", res);
//   } catch (error) {
//     console.error("Error fetching product weight data:", error);
//     context?.alertBox("error", "Failed to fetch weight data");
//   }
// };

 
//   useEffect(()=>{
//   getAllProductRam();
//   getAllProductWeight();
// },[])

//   const selectCatByName = (name) =>
//     setFormData((prev) => ({ ...prev, catName: name }));

//   const handleChangeProSubCat = (e) => {
//     const selectedId = e.target.value;
//     setProductSubCategory(selectedId);
//     setFormData((prev) => ({
//       ...prev,
//       subCatId: selectedId,
//     }));
//   };

//   const selectSubCatByName = (name) =>
//     setFormData((prev) => ({ ...prev, subCat: name }));

//   const handleChangeProThirdCat = (e) => {
//     const selectedId = e.target.value;
//     setProductThirdLevelCategory(selectedId);
//     setFormData((prev) => ({
//       ...prev,
//       thirdSubCatId: selectedId,
//     }));
//   };

//   const selectThirdCatByName = (name) =>
//     setFormData((prev) => ({ ...prev, thirdSubCat: name }));

//   const handleChangeIsFeatured = (e) => {
//     const selected = e.target.value === "true";
//     setIsFeatured(selected);
//     setFormData((prev) => ({
//       ...prev,
//       isFeatured: selected,
//     }));
//   };

//   const handleChangeProRams = (event) => {
//     const {
//       target: { value },
//     } = event;
//     const selected = typeof value === "string" ? value.split(",") : value;
//     setProductRams(selected);
//     setFormData((prev) => ({
//       ...prev,
//       proCatRam: selected,
//     }));
//   };

//   const handleChangeProWeight = (event) => {
//     const selected =
//       typeof event.target.value === "string"
//         ? event.target.value.split(",")
//         : event.target.value;
//     setProductWeight(selected);
//     setFormData((prev) => ({
//       ...prev,
//       productWeight: selected,
//     }));
//   };

//   const handleChangeProSize = (event) => {
//     const selected =
//       typeof event.target.value === "string"
//         ? event.target.value.split(",")
//         : event.target.value;
//     setProductSize(selected);
//     setFormData((prev) => ({
//       ...prev,
//       size: selected,
//     }));
//   };

//   const handleChangeProRating = (e) => {
//     setFormData((prev) => ({
//       ...prev,
//       rating: e.target.value,
//     }));
//   };
 

//   const removeImage = async (image, index) => {
//     try {
//       const res = await deleteImages(`/api/product/deleteImage?img=${image}`);
//       if (res.data?.result?.result === "ok") {
//         setPreview((prev) => prev.filter((_, i) => i !== index));
//         setFormData((prev) => ({
//           ...prev,
//           images: prev.images.filter((_, i) => i !== index),
//         }));
//       } else {
//         console.warn("Failed to delete image:", res.data);
//       }
      
//     } catch (error) {
//       console.error("Error deleting image:", error);
//     }
//   };
//   const removeBannerImages = async (image, index) => {
//     try {
//       const res = await deleteImages(`/api/product/deleteImage?img=${image}`);
      
//        if (res.data?.result?.result === "ok") {
//         setBannerPreview((prev) => prev.filter((_, i) => i !== index));
//         setFormData((prev) => ({
//           ...prev,
//           bannerImages: prev.bannerImages.filter((_, i) => i !== index),
//         }));
//       } else {
//         console.warn("Failed to delete image:", res.data);
//       }
//     } catch (error) {
//       console.error("Error deleting image:", error);
//     }
//   };
// const onChangeFile = async (e, apiEndPoint) => {
//   try {
//     const files = e.target.files;
//     setUploading(true);
//     const formData1 = new FormData();

//     for (let i = 0; i < files.length; i++) {
//       if (
//         files[i] &&
//         ["image/jpeg", "image/jpg", "image/png", "image/webp"].includes(files[i].type)
//       ) {
//         formData1.append("images", files[i]);
//       } else {
//         context?.alertBox("error", "Please select a valid jpg, png, or webp image file");
//         setUploading(false);
//         return;
//       }
//     }

//     const res = await postImages(apiEndPoint, formData1);
//     setUploading(false);

//     if (res?.data?.images?.length > 0) {
//       setPreview((prev) => [...prev, ...res.data.images]);
//       setFormData((prev) => ({
//         ...prev,
//         images: [...(prev.images || []), ...res.data.images],
//       }));
//     }
//   } catch (error) {
//     console.error(error);
//     setUploading(false);
//   }
// };

// const onChangeFile2 = async (e, apiEndPoint) => {
//   try {
//     const files = e.target.files;
//     setUploading(true);
//     const formData1 = new FormData();

//     for (let i = 0; i < files.length; i++) {
//       if (
//         files[i] &&
//         ["image/jpeg", "image/jpg", "image/png", "image/webp"].includes(files[i].type)
//       ) {
//         formData1.append("bannerImages", files[i]);
//       } else {
//         context?.alertBox("error", "Please select a valid jpg, png, or webp image file");
//         setUploading(false);
//         return;
//       }
//     }

//     const res = await postImages(apiEndPoint, formData1);
//     console.log("bannerPreview",res)
//     setUploading(false);

//     if (res?.data?.bannerImages?.length > 0) {
//       setBannerPreview((prev) => [...prev, ...res?.data?.bannerImages]);
//       setFormData((prev) => ({
//         ...prev,
//         bannerImages: [...(prev.bannerImages || []), ...res?.data?.bannerImages],
//       }));
//     }
//   } catch (error) {
//     console.error(error);
//     setUploading(false);
//   }
// };
// //todo:test
// const handleSubmit = async (e) => {
//   e.preventDefault();
//   setIsLoading(true);

//   try {
//     if (preview?.length === 0) {
//       context.alertBox("error", "Please select product images");
//       setIsLoading(false);
//       return;
//     }

//     const price = Number(formData?.price);
//     const oldPrice = Number(formData?.oldPrice);

//     if (price > oldPrice) {
//       context?.alertBox("error", "The price cannot be greater than the old price");
//       setIsLoading(false);
//       return;
//     }

//     console.log("Submitting Form Data:", formData);

//     const res = await postData(`/api/product/createProduct`, formData);

//     if (res?.success) {
//       context.alertBox("success", res?.message);
//       setTimeout(() => {
//         setIsLoading(false);
//         navigate("/products");
//       }, 1000);
//     } else {
//       context.alertBox("error", res?.message || "Failed to create product");
//       setIsLoading(false);
//     }

//   } catch (error) {
//     console.error("Error submitting product:", error);
//     context.alertBox("error", "Something went wrong while creating the product");
//     setIsLoading(false);
//   }
// };


  
//   const sizes = ["S", "M", "L", "XL","XXL"];

//   return (

    
//    <section className="bg-white shadow-md !p-6 rounded-lg w-full mx-auto">
//      <div className="flex justify-between items-center !mb-6">
//         <h3 className="text-2xl font-semibold text-gray-800">Add Product</h3>
         
//         <Button
//           variant="outlined"
//           onClick={()=> navigate("/productsSection")}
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
//           label="Product Name"
//           variant="outlined"
//           margin="normal"
//           name='name'
//           value={formData.name}
//           onChange={onChangeInput}
//           required
//           sx={{ borderRadius: '8px' }}
//         />
//         <TextField
//           fullWidth
//           label="Product Description"
//           variant="outlined"
//           margin="normal"
//           multiline
//           rows={4}
//           name='description'
//           value={formData.description}
//           onChange={onChangeInput}
//           required
//           sx={{ borderRadius: '8px' }}
//         />
//         <button
//   // onClick={handleAIGenerate}
//   className="bg-black text-white px-4 py-2 rounded"
// >
//   Generate with AI 🤖
// </button>
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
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
//                 <MenuItem onClick={()=>selectSubCatByName(subCat.name)} key={subIndex} value={subCat._id}>{subCat.name}</MenuItem>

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
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
//           <TextField
//             label="Product Old Price"
//             variant="outlined"
//             type="number"
//             name='oldPrice'
//             required
//           value={formData.oldPrice}
//           onChange={onChangeInput}
//             margin="normal"
//             sx={{ borderRadius: '8px' }}
//           />
//           {/* isFeatured */}
//           <FormControl fullWidth variant="outlined" margin="normal">
//             <InputLabel>Is Featured?</InputLabel>
//             <Select
//               value={isFeatured}
//               label="Is Featured?"
//               onChange={handleChangeIsFeatured}
//               sx={{ borderRadius: '8px' }}
//             >
//               <MenuItem value="true">Yes</MenuItem>
//               <MenuItem value="false">No</MenuItem>
//             </Select>
//           </FormControl>
//           <TextField
//             label="Product Stock"
//             variant="outlined"
//             type="number"
//            name='countInStock'
//           value={formData.countInStock}
//           onChange={onChangeInput}
//             margin="normal"
//             required
//             sx={{ borderRadius: '8px' }}
//           />
//             <TextField
//             label="Product Brand"
//             variant="outlined"
//             type="text"
//            name='brand'
//           value={formData.brand}
//           onChange={onChangeInput}
//             margin="normal"
//             sx={{ borderRadius: '8px' }}
//           />
          
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
//           <TextField
//             label="Product Discount (%)"
//             variant="outlined"
//             type="number"
//            name='discount'
//            required
//           value={formData.discount}
//           onChange={onChangeInput}
//             margin="normal"
//             InputProps={{
//     readOnly: true,
//   }}
//             sx={{ borderRadius: '8px' }}
//           />
//           {/*productRams*/}
//           <FormControl fullWidth variant="outlined" margin="normal">
//             <InputLabel>Product RAMS</InputLabel>
            
//             <Select
//               multiple
//               value={productRams}
//               label="Product RAMS"
//               onChange={handleChangeProRams}
//               sx={{ borderRadius: '8px' }}
//             >

//               {ramsData.map((ram , ind) => (
//                 <MenuItem key={ind} value={ram?.name}>{ram?.name}</MenuItem>
//               ))}
//             </Select>
//           </FormControl>
//           {/*productWeight*/}
//           <FormControl fullWidth variant="outlined" margin="normal">
//             <InputLabel>Product Weight</InputLabel>
//             <Select
//               multiple
//               value={productWeight}
//               label="Product Weight"
//               onChange={handleChangeProWeight}
//               sx={{ borderRadius: '8px' }}
//             >
//               <MenuItem value=""><em>Select Weight</em></MenuItem>
//               {weightData.map((weight , ind) => (
//                 <MenuItem key={ind} value={weight?.name}>{weight?.name}</MenuItem>
//               ))}
//             </Select>
//           </FormControl>
//           {/*productSize*/}
//           <FormControl fullWidth variant="outlined" margin="normal">
//             <InputLabel>Product Size</InputLabel>
//             <Select
//               multiple
//               value={productSize}
//               label="Product Size"
//               onChange={handleChangeProSize}
//               sx={{ borderRadius: '8px' }}
//             >
//               <MenuItem value=""><em>Select Size</em></MenuItem>
//               {sizes.map((size) => (
//                 <MenuItem key={size} value={size}>{size}</MenuItem>
//               ))}
//             </Select>
//           </FormControl>
//         </div>

//         <div className="mt-6">
//           <Typography component="legend">Product Rating</Typography>
//           <Rating
//             name="product-rating"
//             required
//             defaultValue={1}
//             // value={productRating}
//             onChange={ handleChangeProRating}
//             // precision={0.5}
//             size="large"
//           />
//         </div>
//         <Typography variant="h6" className="font-semibold !mb-2 !mt-6 ">Media & Images</Typography>
    

// <div className="flex flex-col md:flex-row  p-4 items-center justify-center gap-4 w-full rounded-lg bg-gray-100">
//   {/* Image Upload Section */}
//   <div className="flex items-center justify-center w-full md:w-[20%] h-48 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition">
//     <label
//       htmlFor="product-image-upload"
//       className="flex flex-col items-center justify-center w-full h-full"
//     >
//       <CloudUploadIcon sx={{ fontSize: 40, color: 'text.secondary' }} />
//       <p className="mt-2 text-sm text-gray-500 text-center">Image Upload</p>
//     </label>
//     <input
//       id="product-image-upload"
//       type="file"
//       accept="image/*"
//       className="hidden"
//       onChange={(e) => onChangeFile(e, "/api/product/uploadImages")}
//       multiple
//       name="images"
//       setPreview={setPreview}
//     />
//   </div>

//   {/* Preview Section */}
//   <div className="w-full md:w-[80%] flex items-center gap-2 space-x-4 rounded-lg p-4 h-48 overflow-x-scroll overflow-y-hidden">
//     {preview?.length > 0 &&
//       preview.map((image, index) => (
//         <div className="relative flex gap-1 h-47 w-42 !pt-5" key={index}>
//           <CiCircleRemove
//             className="bg-red-500 rounded-full text-white text-[18px] absolute left-36 cursor-pointer hover:bg-red-600 transition"
//             onClick={() => removeImage(image, index)}
//           />
//           <img
//             src={image}
//             alt="Product Preview"
//             className="w-40 h-46 object-cover rounded-md"
//           />
//         </div>
//       ))}
//   </div>
// </div>

                
//                   {/* Image Upload */}
//          <div className="flex  gap-5  items-center !mb-3 !mt-5">
//                   <Typography variant="h6" className="font-semibold  ">Banner Images</Typography>

//                    <Switch
//                      checked={showBannerImagesToggle}
//                      onChange={(e) => 
//                     {
//                     setShowBannerImagesToggle(e.target.checked)
//                     formData.isFeaturedBanner = e.target.checked
//                      }}
//                    />
//                  </div>
         
                 
// <div className="flex flex-col md:flex-row p-4 items-center justify-center gap-4 w-full rounded-lg bg-gray-100">
//   <div className="flex items-center justify-center w-full md:w-[20%] h-48 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition">
//     <label
//       htmlFor="banner-image-upload"
//       className="flex flex-col items-center justify-center w-full h-full text-center"
//     >
//       <CloudUploadIcon sx={{ fontSize: 40, color: 'text.secondary' }} />
//       <p className="mt-2 text-sm text-gray-500">Upload Banner</p>
//     </label>
//     <input
//       id="banner-image-upload"
//       type="file"
//       accept="image/*"
//       className="hidden"
//       onChange={(e) => onChangeFile2(e, '/api/product/uploadBannerImages')}
//       multiple
//       name="bannerImages"
//       setBannerPreview={setBannerPreview}
//     />
//   </div>
 
//   <div className="w-full md:w-[80%] h-48 rounded-lg p-2 flex gap-3 overflow-x-auto overflow-y-hidden">
//     {bannerPreview?.length > 0 &&
//       bannerPreview.map((image, index) => (
//         <div
//           key={index}
//           className="relative flex-shrink-0 h-44 w-40 rounded-md"
//         >
//           <button
//             type="button"
//             className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-[2px] hover:bg-red-600 transition"
//             onClick={() => removeBannerImages(image, index)}
//           >
//             <CiCircleRemove className="text-[18px]" />
//           </button>
//           <img
//             src={image}
//             alt="Banner Preview"
//             className="w-full h-full object-cover rounded-md shadow-sm"
//           />
//         </div>
//       ))}
//   </div>
// </div>


//          <TextField
//           fullWidth
//           label="Banner Title"
//           variant="outlined"
//           margin="normal"
//           multiline
//           rows={1}
//           name='bannerTitle'
//           value={formData.bannerTitle}
//           onChange={onChangeInput}
//           sx={{ borderRadius: '8px' }}
//         />
                 
          


//         <div className="flex justify-end mt-8">
//           <Button
//             type="submit"
//             variant="contained"
//             startIcon={<AddIcon />}
//             sx={{
//               bgcolor: '#2563EB',
//               '&:hover': {
//                 bgcolor: '#1D4ED8',
//               },
//               py: 1.5,
//               px: 3,
//               fontWeight: 'bold',
//               borderRadius: '8px',
//               boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
//               textTransform: 'none',
//             }}
//           >
//            {
//                          isLoading === true ?
//                            <CircularProgress color="inherit" />
//                          :
//                            'Add product'
           
//                        }
//           </Button>
//         </div>
//       </form>
//     </section>
    
//   );
// };

// export default AddProductPage;



//todo:test 
import React, { useContext, useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Rating,
  Select,
  Switch,
  TextField,
  Typography,
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { myContext } from "../../App";
import { deleteImages, getData, postData, postImages } from "../../utils/api";
import { CiCircleRemove } from "react-icons/ci";
import { useNavigate } from "react-router-dom";
import CircularProgress from '@mui/material/CircularProgress';
import { useEffect } from "react";

const AddProductPage = ({ onBackClick }) => {
  const context = useContext(myContext);
  const navigate = useNavigate();

  const [preview, setPreview] = useState([]);
  const [bannerPreview, setBannerPreview] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [productRams, setProductRams] = useState([]);
  const [productWeight, setProductWeight] = useState([]);
  const [productSize, setProductSize] = useState([]);
  const [productCategory, setProductCategory] = useState("");
  const [productSubCategory, setProductSubCategory] = useState("");
  const [productThirdLevelCategory, setProductThirdLevelCategory] = useState("");
  const [isFeatured, setIsFeatured] = useState(false);
  const [productImage, setProductImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [ramsData, setRamsData] = useState([]);
  const [weightData, setWeightData] = useState([]);
  const [showBannerImagesToggle, setShowBannerImagesToggle] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiLanguage, setAiLanguage] = useState("English");


  const [formData, setFormData] = useState({
    name: "",
    description: "",
    images: [],
    bannerImages:[],
    bannerTitle:"",
    brand: "",
    price: "",
    oldPrice: "",
    category:"",
    catName: "",
    catId: "",
    subCat: "",
    subCatId: "",
    thirdSubCat: "",
    thirdSubCatId: "",
    countInStock: "",
    rating: "",
    isFeatured: false,
    discount: "",
    proCatRam: [],
    size: [],
    productWeight: [],
    isFeaturedBanner: false
  });

 
const onChangeInput = (e) => {
  const { name, value } = e.target;

  setFormData((prev) => {
    // Update the state first
    const updatedData = { ...prev, [name]: value };

    // Parse price and oldPrice as numbers
    const price = parseFloat(updatedData.price);
    const oldPrice = parseFloat(updatedData.oldPrice);

    // Reset discount and error by default
    updatedData.discount = "";
    updatedData.error = "";

    // Only calculate if both are valid numbers
    if (!isNaN(price) && !isNaN(oldPrice) && oldPrice > 0) {
      if (price > oldPrice) {
        updatedData.error = "Price cannot be greater than old price";
      } else {
        // price <= oldPrice
        const discount = ((oldPrice - price) / oldPrice) * 100;
        updatedData.discount = Math.round(discount);
      }
    }

    return updatedData;
  });
};
  // const handleChangeProCat = (e) => {
  //   const selectedId = e.target.value;
  //   setProductCategory(selectedId);
  //   setFormData((prev) => ({
  //     ...prev,
  //     catId: selectedId,
  //   }));
  //   setFormData((prev) => ({
  //     ...prev,
  //     category: selectedId,
  //   }));
  // };
 
  const handleChangeProCat = (e) => {
  const selectedId = e.target.value;

  setProductCategory(selectedId);
  setProductSubCategory("");
  setProductThirdLevelCategory("");

  setFormData((prev) => ({
    ...prev,
    catId: selectedId,
    category: selectedId,
    subCatId: "",
    thirdSubCatId: "",
  }));
};

  //todo:test
 
  const getAllProductRam = async () => {
  try {
    const res = await getData(`/api/product/getAllProRam/get`);
    setRamsData(res?.productRams || []);
    console.log("Product RAM data:", res);
  } catch (error) {
    console.error("Error fetching product RAM data:", error);
    context?.alertBox("error", "Failed to fetch RAM data");
  }
};

const getAllProductWeight = async () => {
  try {
    const res = await getData(`/api/product/getAllProWeight/get`);
    setWeightData(res?.productWeight || []);
    console.log("Product weight data:", res);
  } catch (error) {
    console.error("Error fetching product weight data:", error);
    context?.alertBox("error", "Failed to fetch weight data");
  }
};

 
  useEffect(()=>{
  getAllProductRam();
  getAllProductWeight();
},[])

  const selectCatByName = (name) =>
    setFormData((prev) => ({ ...prev, catName: name }));
//     setFormData((prev) => ({ ...prev, catName: name }));
  // const handleChangeProSubCat = (e) => {
  //   const selectedId = e.target.value;
  //   setProductSubCategory(selectedId);
  //   setFormData((prev) => ({
  //     ...prev,
  //     subCatId: selectedId,
  //   }));
  // };
const handleChangeProSubCat = (e) => {
  const selectedId = e.target.value;

  setProductSubCategory(selectedId);
  setProductThirdLevelCategory("");

  setFormData((prev) => ({
    ...prev,
    subCatId: selectedId,
    thirdSubCatId: "",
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

  const handleChangeIsFeatured = (e) => {
    const selected = e.target.value === "true";
    setIsFeatured(selected);
    setFormData((prev) => ({
      ...prev,
      isFeatured: selected,
    }));
  };

  const handleChangeProRams = (event) => {
    const {
      target: { value },
    } = event;
    const selected = typeof value === "string" ? value.split(",") : value;
    setProductRams(selected);
    setFormData((prev) => ({
      ...prev,
      proCatRam: selected,
    }));
  };

  const handleChangeProWeight = (event) => {
    const selected =
      typeof event.target.value === "string"
        ? event.target.value.split(",")
        : event.target.value;
    setProductWeight(selected);
    setFormData((prev) => ({
      ...prev,
      productWeight: selected,
    }));
  };

  const handleChangeProSize = (event) => {
    const selected =
      typeof event.target.value === "string"
        ? event.target.value.split(",")
        : event.target.value;
    setProductSize(selected);
    setFormData((prev) => ({
      ...prev,
      size: selected,
    }));
  };

  const handleChangeProRating = (e) => {
    setFormData((prev) => ({
      ...prev,
      rating: e.target.value,
    }));
  };
 

  const removeImage = async (image, index) => {
    try {
      const res = await deleteImages(`/api/product/deleteImage?img=${image}`);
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
  const removeBannerImages = async (image, index) => {
    try {
      const res = await deleteImages(`/api/product/deleteImage?img=${image}`);
      
       if (res.data?.result?.result === "ok") {
        setBannerPreview((prev) => prev.filter((_, i) => i !== index));
        setFormData((prev) => ({
          ...prev,
          bannerImages: prev.bannerImages.filter((_, i) => i !== index),
        }));
      } else {
        console.warn("Failed to delete image:", res.data);
      }
    } catch (error) {
      console.error("Error deleting image:", error);
    }
  };
const onChangeFile = async (e, apiEndPoint) => {
  try {
    const files = e.target.files;
    setUploading(true);
    const formData1 = new FormData();

    for (let i = 0; i < files.length; i++) {
      if (
        files[i] &&
        ["image/jpeg", "image/jpg", "image/png", "image/webp"].includes(files[i].type)
      ) {
        formData1.append("images", files[i]);
      } else {
        context?.alertBox("error", "Please select a valid jpg, png, or webp image file");
        setUploading(false);
        return;
      }
    }

    const res = await postImages(apiEndPoint, formData1);
    setUploading(false);

    if (res?.data?.images?.length > 0) {
      setPreview((prev) => [...prev, ...res.data.images]);
      setFormData((prev) => ({
        ...prev,
        images: [...(prev.images || []), ...res.data.images],
      }));
    }
  } catch (error) {
    console.error(error);
    setUploading(false);
  }
};

const onChangeFile2 = async (e, apiEndPoint) => {
  try {
    const files = e.target.files;
    setUploading(true);
    const formData1 = new FormData();

    for (let i = 0; i < files.length; i++) {
      if (
        files[i] &&
        ["image/jpeg", "image/jpg", "image/png", "image/webp"].includes(files[i].type)
      ) {
        formData1.append("bannerImages", files[i]);
      } else {
        context?.alertBox("error", "Please select a valid jpg, png, or webp image file");
        setUploading(false);
        return;
      }
    }

    const res = await postImages(apiEndPoint, formData1);
    console.log("bannerPreview",res)
    setUploading(false);

    if (res?.data?.bannerImages?.length > 0) {
      setBannerPreview((prev) => [...prev, ...res?.data?.bannerImages]);
      setFormData((prev) => ({
        ...prev,
        bannerImages: [...(prev.bannerImages || []), ...res?.data?.bannerImages],
      }));
    }
  } catch (error) {
    console.error(error);
    setUploading(false);
  }
};
//todo:test
const handleSubmit = async (e) => {
  e.preventDefault();
  setIsLoading(true);

  try {
    if (preview?.length === 0) {
      context.alertBox("error", "Please select product images");
      setIsLoading(false);
      return;
    }

    const price = Number(formData?.price);
    const oldPrice = Number(formData?.oldPrice);

    if (price > oldPrice) {
      context?.alertBox("error", "The price cannot be greater than the old price");
      setIsLoading(false);
      return;
    }

    console.log("Submitting Form Data:", formData);

    const res = await postData(`/api/product/createProduct`, formData);

    if (res?.success) {
      context.alertBox("success", res?.message);
      setTimeout(() => {
        setIsLoading(false);
        navigate("/products");
      }, 1000);
    } else {
      context.alertBox("error", res?.message || "Failed to create product");
      setIsLoading(false);
    }

  } catch (error) {
    console.error("Error submitting product:", error);
    context.alertBox("error", "Something went wrong while creating the product");
    setIsLoading(false);
  }
};

const handleAIGenerate = async () => {
  if (!formData.name || !formData.catName) {
    context.alertBox("error", "Please enter product name & category first");
    return;
  }

  try {
    setAiLoading(true);

    const res = await postData("/api/ai/product/generate", {
      name: formData.name,
      description: formData.description,
      brand: formData.brand,
      catName: formData.catName,
      subCat: formData.subCat,
      price: formData.price,
      discount: formData.discount,
      language: aiLanguage
    });

    if (res?.success) {
      setFormData((prev) => ({
        ...prev,
        name: res.data.seoTitle || prev.name,
        description: res.data.description || prev.description,
        bannerTitle: res.data.bannerTitle || prev.bannerTitle
        // keywords can be saved later if you add field
      }));

      context.alertBox("success", "AI content generated successfully");
    } else {
      context.alertBox("error", "AI generation failed");
    }
  } catch (error) {
    console.error(error);
    context.alertBox("error", "AI error occurred");
  } finally {
    setAiLoading(false);
  }
};

  
  const sizes = ["S", "M", "L", "XL","XXL"];

  return (

    <>
    
    
   <section className="bg-white shadow-md !p-6 rounded-lg w-full mx-auto">
     <div className="flex justify-between items-center !mb-6">
        <h3 className="text-2xl font-semibold text-gray-800">Add Product</h3>
         <div className="flex gap-x-5">
          {/* <FormControl size="small" sx={{ width: 100 }}>
  <InputLabel>AI Language</InputLabel>
  <Select
    value={aiLanguage}
    label="AI Language"
    onChange={(e) => setAiLanguage(e.target.value)}
  >
    <MenuItem value="English">English</MenuItem>
    <MenuItem value="Urdu">Urdu</MenuItem>
    <MenuItem value="Arabic">Arabic</MenuItem>
    <MenuItem value="French">French</MenuItem>
    <MenuItem value="German">German</MenuItem>
  </Select>
</FormControl> */}
 <Button
          variant="outlined"
          onClick={()=> navigate("/productsSection")}
          sx={{
            py: 1,
            px: 2,
            borderRadius: '8px',
            textTransform: 'none',
          }}
        >
          Back to List
        </Button>
         </div>
       

      </div>
      
      <form onSubmit={handleSubmit}>
        <TextField
          fullWidth
          label="Product Name"
          variant="outlined"
          margin="normal"
          name='name'
          value={formData.name}
          onChange={onChangeInput}
          required
          sx={{ borderRadius: '8px' }}
        />
        <TextField
          fullWidth
          label="Product Description"
          variant="outlined"
          margin="normal"
          multiline
          rows={4}
          name='description'
          value={formData.description}
          onChange={onChangeInput}
          required
          sx={{ borderRadius: '8px' }}
        />
   

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
          {/* ProCategory */}
          <FormControl fullWidth variant="outlined" margin="normal" required>
            <InputLabel>Product Category</InputLabel>
            {
              context?.catData?.length !== 0 && 
              <Select
              value={productCategory}
              label="Product Category"
              onChange={handleChangeProCat}
              sx={{ borderRadius: '8px' }}
            >
              {context?.catData?.map((cat , index) => (
                <MenuItem onClick={()=>selectCatByName(cat?.name)} key={index} value={cat?._id}>{cat?.name}</MenuItem>
              ))}
            </Select>
            }
            
          </FormControl>
         

          {/* proSubCategory */}
          {/* <FormControl fullWidth variant="outlined" margin="normal" >
            <InputLabel>Product Sub Category</InputLabel>
            { 
            context?.catData?.children !== 0 && 
            <Select
              value={productSubCategory}
              label="Product Sub Category"
              onChange={handleChangeProSubCat}
              sx={{ borderRadius: '8px' }}
              // disabled={!productCategory}
            >
              {context?.catData?.map((cat, subIndex) => {                
                 return(
                  cat?.children?.map((subCat , index)=>(
                <MenuItem onClick={()=>selectSubCatByName(subCat.name)} key={subIndex} value={subCat._id}>{subCat.name}</MenuItem>

                  ))
                )
               })}
            </Select>
            }
            
          </FormControl> */}
        <FormControl fullWidth variant="outlined" margin="normal">
  <InputLabel>Product Sub Category</InputLabel>

  <Select
    value={productSubCategory}
    label="Product Sub Category"
    onChange={handleChangeProSubCat}
    sx={{ borderRadius: "8px" }}
    disabled={!productCategory}
  >
    <MenuItem value=""><em>No Sub Cat</em></MenuItem>

    {context?.catData
      ?.find(cat => cat._id === productCategory)
      ?.children?.map((subCat) => (
        <MenuItem
          key={subCat._id}
          value={subCat._id}
          onClick={() => selectSubCatByName(subCat.name)}
        >
          {subCat.name}
        </MenuItem>
      ))}
  </Select>
</FormControl>

          {/* proThirdCategory */}
          {/* <FormControl fullWidth variant="outlined" margin="normal">
            <InputLabel>Product Third Level Category</InputLabel>
            { 
            context?.catData?.children !== 0 && 
            <Select
              value={productThirdLevelCategory}
              label="Product ThirdSub Category"
              onChange={handleChangeProThirdCat}
              sx={{ borderRadius: '8px' }}
              // disabled={!productCategory}
            >
              {context?.catData?.map((cat, index) => {                
                return(
                  cat?.children?.map((subCat , subIndex)=>{ 
                    return(
                       subCat?.children?.length !==0 && subCat?.children?.map((thirdCat , thirdIndex)=>(
                        <MenuItem onClick={()=>selectThirdCatByName(thirdCat.name)} key={thirdIndex} value={thirdCat._id}>{thirdCat.name}</MenuItem>

                       ))
                    )

              })
                )
               })}
            </Select>
            }
            
          </FormControl> */}
             <FormControl fullWidth variant="outlined" margin="normal">
  <InputLabel>Product Third Level Category</InputLabel>

  <Select
    value={productThirdLevelCategory}
    label="Product Third Level Category"
    onChange={handleChangeProThirdCat}
    sx={{ borderRadius: "8px" }}
    disabled={!productSubCategory}
  >
    <MenuItem value=""><em>No Third Cat</em></MenuItem>

    {context?.catData
      ?.find(cat => cat._id === productCategory)
      ?.children
      ?.find(sub => sub._id === productSubCategory)
      ?.children?.map((thirdCat) => (
        <MenuItem
          key={thirdCat._id}
          value={thirdCat._id}
          onClick={() => selectThirdCatByName(thirdCat.name)}
        >
          {thirdCat.name}
        </MenuItem>
      ))}
  </Select>
</FormControl>
          <TextField
            label="Product Price"
            variant="outlined"
            type="number"
            name='price'
          value={formData.price}
          onChange={onChangeInput}
            margin="normal"
            required
            sx={{ borderRadius: '8px' }}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
          <TextField
            label="Product Old Price"
            variant="outlined"
            type="number"
            name='oldPrice'
            required
          value={formData.oldPrice}
          onChange={onChangeInput}
            margin="normal"
            sx={{ borderRadius: '8px' }}
          />
          {/* isFeatured */}
          <FormControl fullWidth variant="outlined" margin="normal">
            <InputLabel>Is Featured?</InputLabel>
            <Select
              value={isFeatured}
              label="Is Featured?"
              onChange={handleChangeIsFeatured}
              sx={{ borderRadius: '8px' }}
            >
              <MenuItem value="true">Yes</MenuItem>
              <MenuItem value="false">No</MenuItem>
            </Select>
          </FormControl>
          <TextField
            label="Product Stock"
            variant="outlined"
            type="number"
           name='countInStock'
          value={formData.countInStock}
          onChange={onChangeInput}
            margin="normal"
            required
            sx={{ borderRadius: '8px' }}
          />
            <TextField
            label="Product Brand"
            variant="outlined"
            type="text"
           name='brand'
          value={formData.brand}
          onChange={onChangeInput}
            margin="normal"
            sx={{ borderRadius: '8px' }}
          />
          
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
          <TextField
            label="Product Discount (%)"
            variant="outlined"
            type="number"
           name='discount'
           required
          value={formData.discount}
          onChange={onChangeInput}
            margin="normal"
            InputProps={{
    readOnly: true,
  }}
            sx={{ borderRadius: '8px' }}
          />
          {/*productRams*/}
          <FormControl fullWidth variant="outlined" margin="normal">
            <InputLabel>Product RAMS</InputLabel>
            
            <Select
              multiple
              value={productRams}
              label="Product RAMS"
              onChange={handleChangeProRams}
              sx={{ borderRadius: '8px' }}
            >
    <MenuItem value=""><em>No Ram</em></MenuItem>

              {ramsData.map((ram , ind) => (
                <MenuItem key={ind} value={ram?.name}>{ram?.name}</MenuItem>
              ))}
            </Select>
          </FormControl>
          {/*productWeight*/}
          <FormControl fullWidth variant="outlined" margin="normal">
            <InputLabel>Product Weight</InputLabel>
            <Select
              multiple
              value={productWeight}
              label="Product Weight"
              onChange={handleChangeProWeight}
              sx={{ borderRadius: '8px' }}
            >
              <MenuItem value=""><em>Select Weight</em></MenuItem>
              {weightData.map((weight , ind) => (
                <MenuItem key={ind} value={weight?.name}>{weight?.name}</MenuItem>
              ))}
            </Select>
          </FormControl>
          {/*productSize*/}
          <FormControl fullWidth variant="outlined" margin="normal">
            <InputLabel>Product Size</InputLabel>
            <Select
              multiple
              value={productSize}
              label="Product Size"
              onChange={handleChangeProSize}
              sx={{ borderRadius: '8px' }}
            >
              <MenuItem value=""><em>Select Size</em></MenuItem>
              {sizes.map((size) => (
                <MenuItem key={size} value={size}>{size}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </div>

        <div className="!mt-4  flex justify-between">
          <div className="!mt-6">
              <Typography component="legend">Product Rating</Typography>
          <Rating
            name="product-rating"
            required
            defaultValue={1}
            // value={productRating}
            onChange={ handleChangeProRating}
            // precision={0.5}
            size="large"
          />

          </div>
        
          {/* <Button
  type="button"
  onClick={handleAIGenerate}
  disabled={aiLoading}
  className="!bg-black !text-white h-14 !px-4 !py-0 !rounded !flex !items-center !gap-0 !mt-0"
>
  {aiLoading ? (
    <>
      <CircularProgress size={18} color="inherit" />
      Generating...
    </>
  ) : (
    <>Generate with AI 🤖</>
  )}
</Button> */}
        </div>
            
        <Typography variant="h6" className="font-semibold !mb-2 !mt-6 ">Media & Images</Typography>
    

<div className="flex flex-col md:flex-row  p-4 items-center justify-center gap-4 w-full rounded-lg bg-gray-100">
  {/* Image Upload Section */}
  <div className="flex items-center justify-center w-full md:w-[20%] h-48 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition">
    <label
      htmlFor="product-image-upload"
      className="flex flex-col items-center justify-center w-full h-full"
    >
      <CloudUploadIcon sx={{ fontSize: 40, color: 'text.secondary' }} />
      <p className="mt-2 text-sm text-gray-500 text-center">Image Upload</p>
    </label>
    <input
      id="product-image-upload"
      type="file"
      accept="image/*"
      className="hidden"
      onChange={(e) => onChangeFile(e, "/api/product/uploadImages")}
      multiple
      name="images"
      setPreview={setPreview}
    />
  </div>

  {/* Preview Section */}
  <div className="w-full md:w-[80%] flex items-center gap-2 space-x-4 rounded-lg p-4 h-48 overflow-x-scroll overflow-y-hidden">
    {preview?.length > 0 &&
      preview.map((image, index) => (
        <div className="relative flex gap-1 h-47 w-42 !pt-5" key={index}>
          <CiCircleRemove
            className="bg-red-500 rounded-full text-white text-[18px] absolute left-36 cursor-pointer hover:bg-red-600 transition"
            onClick={() => removeImage(image, index)}
          />
          <img
            src={image}
            alt="Product Preview"
            className="w-40 h-46 object-cover rounded-md"
          />
        </div>
      ))}
  </div>
</div>

                
                  {/* Image Upload */}
         <div className="flex  gap-5  items-center !mb-3 !mt-5">
                  <Typography variant="h6" className="font-semibold  ">Banner Images</Typography>

                   <Switch
                     checked={showBannerImagesToggle}
                     onChange={(e) => 
                    {
                    setShowBannerImagesToggle(e.target.checked)
                    formData.isFeaturedBanner = e.target.checked
                     }}
                   />
                 </div>
         
                 
<div className="flex flex-col md:flex-row p-4 items-center justify-center gap-4 w-full rounded-lg bg-gray-100">
  <div className="flex items-center justify-center w-full md:w-[20%] h-48 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition">
    <label
      htmlFor="banner-image-upload"
      className="flex flex-col items-center justify-center w-full h-full text-center"
    >
      <CloudUploadIcon sx={{ fontSize: 40, color: 'text.secondary' }} />
      <p className="mt-2 text-sm text-gray-500">Upload Banner</p>
    </label>
    <input
      id="banner-image-upload"
      type="file"
      accept="image/*"
      className="hidden"
      onChange={(e) => onChangeFile2(e, '/api/product/uploadBannerImages')}
      multiple
      name="bannerImages"
      setBannerPreview={setBannerPreview}
    />
  </div>
 
  <div className="w-full md:w-[80%] h-48 rounded-lg p-2 flex gap-3 overflow-x-auto overflow-y-hidden">
    {bannerPreview?.length > 0 &&
      bannerPreview.map((image, index) => (
        <div
          key={index}
          className="relative flex-shrink-0 h-44 w-40 rounded-md"
        >
          <button
            type="button"
            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-[2px] hover:bg-red-600 transition"
            onClick={() => removeBannerImages(image, index)}
          >
            <CiCircleRemove className="text-[18px]" />
          </button>
          <img
            src={image}
            alt="Banner Preview"
            className="w-full h-full object-cover rounded-md shadow-sm"
          />
        </div>
      ))}
  </div>
</div>


         <TextField
          fullWidth
          label="Banner Title"
          variant="outlined"
          margin="normal"
          multiline
          rows={1}
          name='bannerTitle'
          value={formData.bannerTitle}
          onChange={onChangeInput}
          sx={{ borderRadius: '8px' }}
        />
                 
          


        <div className="flex justify-end mt-8">
          <Button
            type="submit"
            variant="contained"
            startIcon={<AddIcon />}
            sx={{
              bgcolor: '#2563EB',
              '&:hover': {
                bgcolor: '#1D4ED8',
              },
              py: 1.5,
              px: 3,
              fontWeight: 'bold',
              borderRadius: '8px',
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
              textTransform: 'none',
            }}
          >
           {
                         isLoading === true ?
                           <CircularProgress color="inherit" />
                         :
                           'Add product'
           
                       }
          </Button>
        </div>
      </form>
    </section>
    </>
  );
};

export default AddProductPage;