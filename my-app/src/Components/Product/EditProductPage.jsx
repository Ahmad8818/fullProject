import React, { useContext, useEffect, useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Rating,
  Select,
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
  });
useEffect(() => {
  getData(`/api/product/${id}`).then((res) => {
    console.log(res);

    if (res?.success && res?.product) {
      const product = res.product;

      setFormData({
        name: product.name || "",
        description: product.description || "",
        images: product.images || [],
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
      });

      setPreview(product.images || []);

      setProductCategory(product.catId || "");
      setProductSubCategory(product.subCatId || "");
      setProductThirdLevelCategory(product.thirdSubCatId || "");
      setProductRams(product.proCatRam || []);
      setProductWeight(product.productWeight || []);
      setProductSize(product.size || []);
      setIsFeatured(product.isFeatured || false);
    }
  });
}, [id]);
  const onChangeInput = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
      images:preview
    }));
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

  const onChangeFile = async (e, apiEndPoint) => {
    try {
      const files = e.target.files;
      setUploading(true);
      const formData1 = new FormData();

      for (let i = 0; i < files.length; i++) {
        if (
          files[i] &&
          ["image/jpeg", "image/jpg", "image/png", "image/webp"].includes(
            files[i].type
          )
        ) {
          formData1.append("images", files[i]);
        } else {
          context?.alertBox(
            "error",
            "Please select a valid jpg, png, or webp image file"
          );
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
          images: [...prev.images, ...res.data.images],
        }));
      }
    } catch (error) {
      console.error(error);
      setUploading(false);
    }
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

  const handleSubmit = (e) => {
    e.preventDefault();

if (preview?.length === 0){
    context.alertBox("error", "please select Product images");
    setIsLoading(false)
}



    // setIsLoading(true)
    console.log(" Submitting Form Data:", formData);
    editData(`/api/product/updatePro/${id}`, { ...formData, images:preview, }).then((res) => {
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

    });
  };

  const rams = ["4GB", "8GB", "16GB", "32GB"];
  const weights = ["Light", "Medium", "Heavy"];
  const sizes = ["Small", "Medium", "Large", "XL"];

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

              {rams.map((ram) => (
                <MenuItem key={ram} value={ram}>{ram}</MenuItem>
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
              {weights.map((weight) => (
                <MenuItem key={weight} value={weight}>{weight}</MenuItem>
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

        <div className="mt-6">
          <Typography variant="h6" className="font-semibold !mb-2">Media & Images</Typography>
          <div className="flex items-center justify-center w-48 h-48 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
            <label htmlFor="product-image-upload" className="flex flex-col items-center justify-center w-full h-full">
              <CloudUploadIcon sx={{ fontSize: 40, color: 'text.secondary' }} />
              <p className="mt-2 text-sm text-gray-500">Image Upload</p>
            </label>
             <input
              id="product-image-upload"
              type="file"
              accept="image/*"
              className="hidden"
               onChange={(e)=>{
                  onChangeFile(e, "/api/product/uploadImages")
                 }}
                 multiple
                 name="images"
                 setPreview={setPreview}
            />
          </div>
          {productImage && (
            <div className="mt-4 p-4 border border-gray-200 rounded-lg">
              <Typography variant="subtitle1">Selected file: {formData.images}</Typography>
            </div>
          )}
        </div>
 <div className="!mt-4 flex items-center space-x-4 border border-gray-200 rounded-lg p-4 "  >

       {

        preview?.length > 0 && preview?.map((image, index)=>{
         return(
              <span className="relative flex gap-1" key={index}>
               <CiCircleRemove className=' bg-[red] rounded-full text-white text-[18px] absolute  bottom-21 left-21' 
              onClick={()=>{removeImage(image , index)}}
              />
              <img
               src={image}
              alt="Product Preview"
              className="w-24 h-24 object-cover rounded-md"
            />
              </span>

            
         )
        })
       }
          </div>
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
    
  );
};

export default EditProductPage;
