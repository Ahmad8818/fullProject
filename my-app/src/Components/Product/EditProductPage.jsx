import React, { useContext, useEffect, useState } from "react";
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
import { deleteImages, editData, getData, postData, postImages } from "../../utils/api";
import { CiCircleRemove } from "react-icons/ci";
import { useNavigate, useParams } from "react-router-dom";
import CircularProgress from '@mui/material/CircularProgress';

const EditProductPage = ({ onBackClick }) => {
  const {id} = useParams();
  const context = useContext(myContext);
  const navigate = useNavigate();
// useEffect(()=>{
//   getData(`/api/product/${id}`).then((res)=>{
//     console.log(res)
    
//   })
// },[])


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
  
const updatePreview = (newImages) => {
    setPreview(newImages);
    setFormData((prev) => ({
      ...prev,
      images: newImages,
    }));
  };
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
isFeaturedBanner:false
  });
  //todo:test
  const getAllProductRam = async () => {
  try {
    const res = await getData(`/api/product/getAllProRam/get`);
    setRamsData(res?.productRams || []);
    console.log("RAMs data:", res);
  } catch (error) {
    console.error("Error fetching RAMs:", error);
    context?.alertBox("error", "Failed to fetch RAMs");
  }
};

const getAllProductWeight = async () => {
  try {
    const res = await getData(`/api/product/getAllProWeight/get`);
    setWeightData(res?.productWeight || []);
    console.log("Weight data:", res);
  } catch (error) {
    console.error("Error fetching weights:", error);
    context?.alertBox("error", "Failed to fetch product weights");
  }
};

  // const getAllProductRam = async () => {
  //   const res = await getData(`/api/product/getAllProRam/get`).then((res)=>{
  //     setRamsData(res?.productRams)
  //     console.log(res)
  //   })
  // }
  // const getAllProductWeight = async () => {
  //   const res = await getData(`/api/product/getAllProWeight/get`).then((res)=>{
  //     setWeightData(res?.productWeight)
  //     console.log(res)
  //   })
  // }
    useEffect(()=>{
    getAllProductRam();
    getAllProductWeight();
  },[])
  //todo:test
  useEffect(() => {
  const fetchProductDetails = async () => {
    try {
      const res = await getData(`/api/product/${id}`);
      console.log("Product data:", res);

      if (res?.success && res?.product) {
        const product = res.product;

        setFormData({
          name: product.name || "",
          description: product.description || "",
          images: product.images || [],
          bannerImages: product.bannerImages || [],
          bannerTitle: product.bannerTitle || [],
          brand: product.brand || "",
          price: product.price || "",
          oldPrice: product.oldPrice || "",
          category: product.catId || "",
          catName: product.catName || "",
          catId: product.catId || "",
          subCat: product.subCat || "",
          subCatId: product.subCatId || "",
          thirdSubCat: product.thirdSubCat || "",
          thirdSubCatId: product.thirdSubCatId || "",
          countInStock: product.countInStock || "",
          rating: product.rating || "",
          isFeatured: product.isFeatured || false,
          discount: product.discount || "",
          proCatRam: product.proCatRam || [],
          size: product.size || [],
          productWeight: product.productWeight || [],
          showBannerImagesToggle: product.isFeaturedBanner || false
        });

        setPreview(product.images || []);
        setBannerPreview(product.bannerImages || []);
        setProductCategory(product.catId || "");
        setProductSubCategory(product.subCatId || "");
        setProductThirdLevelCategory(product.thirdSubCatId || "");
        setProductRams(product.proCatRam || []);
        setProductWeight(product.productWeight || []);
        setProductSize(product.size || []);
        setIsFeatured(product.isFeatured || false);
        setShowBannerImagesToggle(product.isFeaturedBanner || false);
      }
    } catch (error) {
      console.error("Error fetching product details:", error);
      context?.alertBox("error", "Failed to fetch product details");
    }
  };

  fetchProductDetails();
  getAllProductRam();
  getAllProductWeight();
}, [id]);

// useEffect(() => {
//   getData(`/api/product/${id}`).then((res) => {
//     console.log(res);

//     if (res?.success && res?.product) {
//       const product = res.product;

//       setFormData({
//         name: product.name || "",
//         description: product.description || "",
//         images: product.images || [],
//         bannerImages:product.bannerImages || [],
//         bannerTitle:product.bannerTitle || [],
//         brand: product.brand || "",
//         price: product.price || "",
//         oldPrice: product.oldPrice || "",
//         category: product.catId || "",
//         catName: product.catName || "",
//         catId: product.catId || "",
//         subCat: product.subCat || "",
//         subCatId: product.subCatId || "",
//         thirdSubCat: product.thirdSubCat || "",
//         thirdSubCatId: product.thirdSubCatId || "",
//         countInStock: product.countInStock || "",
//         rating: product.rating || "",
//         isFeatured: product.isFeatured || false,
//         discount: product.discount || "",
//         proCatRam: product.proCatRam || [],
//         size: product.size || [],
//         productWeight: product.productWeight || [],
//         showBannerImagesToggle: product.isFeaturedBanner || []

//       });

//       setPreview(product.images || []);
//       setBannerPreview(product.bannerImages ||[])

//       setProductCategory(product.catId || "");
//       setProductSubCategory(product.subCatId || "");
//       setProductThirdLevelCategory(product.thirdSubCatId || "");
//       setProductRams(product.proCatRam || []);
//       setProductWeight(product.productWeight || []);
//       setProductSize(product.size || []);
//       setIsFeatured(product.isFeatured || false);
//       setShowBannerImagesToggle(product.isFeaturedBanner || false)
//     }
//   });
//   getAllProductRam();
//   getAllProductWeight();
// }, [id]);
  // const onChangeInput = (e) => {
  //   const { name, value } = e.target;
  //   setFormData((prev) => ({
  //     ...prev,
  //     [name]: value,
  //     images:preview
  //   }));
  // };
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
  // setFormData((prev) => {
  //   const updatedData = { ...prev, [name]: value };

  //   // Convert to numbers
  //   const price = parseFloat(updatedData.price);
  //   const oldPrice = parseFloat(updatedData.oldPrice);

  //   // Only calculate if both are valid numbers
  //   if (!isNaN(price) && !isNaN(oldPrice) && oldPrice > 0 && price < oldPrice) {
  //     const discount = ((oldPrice - price) / oldPrice) * 100;
  //     updatedData.discount = discount.toFixed(2);
  //   } else {
  //     updatedData.discount = "";
  //   }

  //   return updatedData;
  // });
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

  const handleChangeIsFeatured = (e) => {
    // const selected = e.target.value === "true";
    const selected = e.target.value 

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

//   const onChangeFile = async (e, apiEndPoint) => {
//     try {
//       const files = e.target.files;
//       setUploading(true);
//       const formData1 = new FormData();

//       for (let i = 0; i < files.length; i++) {
//         if (
//           files[i] &&
//           ["image/jpeg", "image/jpg", "image/png", "image/webp"].includes(
//             files[i].type
//           )
//         ) {
//           formData1.append("images", files[i]);
//         } else {
//           context?.alertBox(
//             "error",
//             "Please select a valid jpg, png, or webp image file"
//           );
//           setUploading(false);
//           return;
//         }
//       }

//       const res = await postImages(apiEndPoint, formData1);
//       setUploading(false);

//       if (res?.data?.images?.length > 0) {
//         setPreview((prev) => [...prev, ...res.data.images]);
//         setFormData((prev) => ({
//           ...prev,
//           images: [...prev.images, ...res.data.images],
//         }));
//       }
//     } catch (error) {
//       console.error(error);
//       setUploading(false);
//     }
//   };
// const onChangeFile2 = async (e, apiEndPoint) => {
//     try {
//       const files = e.target.files;
//       setUploading(true);
//       const formData1 = new FormData();

//       for (let i = 0; i < files.length; i++) {
//         if (
//           files[i] &&
//           ["image/jpeg", "image/jpg", "image/png", "image/webp"].includes(
//             files[i].type
//           )
//         ) {
//           formData1.append("bannerImages", files[i]);
//         } else {
//           context?.alertBox(
//             "error",
//             "Please select a valid jpg, png, or webp image file"
//           );
//           setUploading(false);
//           return;
//         }
//       }

//       const res = await postImages(apiEndPoint, formData1);
//       setUploading(false);

//       if (res?.data?.bannerImages?.length > 0) {
//         setBannerPreview((prev) => [...prev, ...res.data.bannerImages]);
//         setFormData((prev) => ({
//           ...prev,
//           bannerImages: [...prev.bannerImages, ...res.data.bannerImages],
//         }));
//       }
//     } catch (error) {
//       console.error(error);
//       setUploading(false);
//     }
//   };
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
  //todo:test
  const handleSubmit = async (e) => {
  e.preventDefault();
  setIsLoading(true);

  // Validation
  if (!preview?.length) {
    context.alertBox("error", "Please select product images");
    setIsLoading(false);
    return;
  }

  if (Number(formData?.price) > Number(formData?.oldPrice)) {
    context.alertBox("error", "The price cannot be greater than the old price");
    setIsLoading(false);
    return;
  }

  try {
    const res = await editData(`/api/product/updatePro/${id}`, {
      ...formData,
      images: preview,
    });

    if (res?.data?.success) {
      context.alertBox("success", res?.data?.message || "Product updated successfully");
      setTimeout(() => {
        setIsLoading(false);
        navigate("/products");
      }, 1000);
    } else {
      context.alertBox("error", res?.data?.message || "Failed to update product");
      setIsLoading(false);
    }
  } catch (error) {
    console.error("Error updating product:", error);
    context.alertBox("error", "An error occurred while updating the product");
    setIsLoading(false);
  }
};

//   const handleSubmit = (e) => {
//     e.preventDefault();

// if (preview?.length === 0){
//     context.alertBox("error", "please select Product images");
//       setIsLoading(false)
//       return false
// }

// if(formData?.price > formData?.oldPrice){
//   context?.alertBox("error","the price is greater then oldPrice ")
//   setIsLoading(false)
//   return false 
// }

//     // setIsLoading(true)
//     console.log(" Submitting Form Data:", formData);
//     editData(`/api/product/updatePro/${id}`, { ...formData, images:preview, }).then((res) => {
//       if (res?.data?.success) { 
//     context.alertBox("success", res?.data?.message || "Product updated successfully");
//     setTimeout(() => {
//       setIsLoading(false);
//       navigate("/products");
//     }, 1000);
//   } else {
//     context.alertBox("error", res?.data?.message || "Failed to update product");
//     setIsLoading(false);
//   }

//     });
//   };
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
    setUploading(false);

    if (res?.data?.bannerImages?.length > 0) {
      setBannerPreview((prev) => [...prev, ...res.data.bannerImages]);
      setFormData((prev) => ({
        ...prev,
        bannerImages: [...(prev.bannerImages || []), ...res.data.bannerImages],
      }));
    }
  } catch (error) {
    console.error(error);
    setUploading(false);
  }
};

  const sizes = ["S", "M", "L", "XL", "XXL"];

  return (
   <section className="bg-white shadow-md !p-6 rounded-lg w-full mx-auto">
      <div className="flex justify-between items-center !mb-6">
        <h3 className="text-2xl font-semibold text-gray-800">Add Product</h3>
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
          <FormControl fullWidth variant="outlined" margin="normal" >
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
            
          </FormControl>
          {/* proThirdCategory */}
          <FormControl fullWidth variant="outlined" margin="normal">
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
              <MenuItem value={true}>Yes</MenuItem>
              <MenuItem value={false}>No</MenuItem>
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
            label="Product Discount"
            variant="outlined"
            type="number"
           name='discount'
           required
          value={formData.discount}
          onChange={onChangeInput}
            margin="normal"
            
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

        <div className="mt-6">
          <Typography component="legend">Product Rating</Typography>
          <Rating
            name="rating"
            required
            defaultValue={1}
            value={formData.rating}
            onChange={ handleChangeProRating}
            // precision={0.5}
            size="large"
          />
        </div>

       
          <Typography variant="h6" className="font-semibold !mb-2">Media & Images</Typography>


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




        <div className="flex  justify-between items-center mb-4">
                  <Typography variant="h6" className="font-semibold !mb-2 !mt-6 ">Banner Images</Typography>

                   <Switch
                     checked={showBannerImagesToggle}
                     onChange={(e) => 
                    {
                    setShowBannerImagesToggle(e.target.checked)
                    formData.isFeaturedBanner = e.target.checked
                     }}
                   />
                 </div>
          {/* <div className="flex p-4  items-center justify-center gap-4 w-full   rounded-lg bg-gray-100">
             <div className="flex items-center justify-center w-[20%] h-48 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 mb-0">
                    <label
                      htmlFor="banner-image-upload"
                      className="flex flex-col items-center justify-center w-full h-full"
                    >
                      <CloudUploadIcon sx={{ fontSize: 40, color: "text.secondary" }} />
                      <p className="mt-2 text-sm text-gray-500">Image Upload</p>
                    </label>
                    <input
                      id="banner-image-upload"
                      type="file"
                      accept="image/*"
                       className="hidden"
                      onChange={(e)=>{
                        onChangeFile2(e, "/api/product/uploadBannerImages")
                      }}
                      multiple
                      name="bannerImage"
                      setBannerPreview={setBannerPreview}
                    />
                   
             </div>
                
              <div className="mt-0 p-0  h-48 w-[80%]  rounded-lg overflow-x-scroll overflow-y-hidden ">
                     {
                          bannerPreview?.length > 0 && bannerPreview?.map((image, index)=>{
                              return(
          
                                
                                   <div className="relative flex gap-1 h-47 w-42 !pt-5" key={index}>
               <CiCircleRemove className=' bg-[red] rounded-full text-white text-[18px] absolute  left-36' 
              onClick={()=>{removeBannerImages(image , index)}}
              />
              <img
               src={image}
              alt="Product Preview"
              className="w-40 h-46 object-cover rounded-md"
            />
              </div>
                     
                               )
                             })
                            }
              </div>
          </div> */}

          <div className="flex flex-col md:flex-row p-4 items-center justify-center gap-4 w-full rounded-lg bg-gray-100">
            {/* Upload Section */}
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
                name="bannerImage"
                setBannerPreview={setBannerPreview}
              />
            </div>
          
            {/* Preview Section */}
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
          // required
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
                           'Update product'
           
                       }
          </Button>
        </div>
      </form>


      
    </section>
    
  );
};

export default EditProductPage;
