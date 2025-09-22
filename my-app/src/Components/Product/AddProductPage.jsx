import React, { useContext, useState } from 'react'
import AddIcon from '@mui/icons-material/Add';
import { Button, FormControl, InputLabel, MenuItem, Rating, Select, TextField, Typography } from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { myContext } from '../../App';
import { deleteImages, postData, postImages } from '../../utils/api';
import { CiCircleRemove } from "react-icons/ci";
import { useNavigate } from 'react-router-dom';

const AddProductPage = ({ onBackClick }) => {
  const context = useContext(myContext);
    const [productName, setProductName] = useState('');
  const [productDescription, setProductDescription] = useState('');
  const [productCategory, setProductCategory] = useState('');
  const [productSubCategory, setProductSubCategory] = useState('');
  const [productThirdLevelCategory, setProductThirdLevelCategory] = useState('');
  const [productPrice, setProductPrice] = useState('');
  const [productOldPrice, setProductOldPrice] = useState('');
  const [isFeatured, setIsFeatured] = useState(false);
  const [productStock, setProductStock] = useState('');
  const [productBrand, setProductBrand] = useState('');
  const [productDiscount, setProductDiscount] = useState('');
  const [productRams, setProductRams] = useState([]);
  const [productWeight, setProductWeight] = useState([]);
  const [productSize, setProductSize] = useState([]);
  const [productRating, setProductRating] = useState(0);
  const [productImage, setProductImage] = useState(null);
  const [preview,setPreview] = useState([])
  const [loading, setIsLoading] = useState(false);
  const selectedImages = [];
  const [uploading, setuploading] = useState(false)
  
 const [formData , setFormData] = useState({
    name:"",
    description:"",
    images:[],
    brand:"",
    price:"",
    oldPrice:"",
    catName:"",
    catId:"",
    subCat:"",
    subCatId:"" ,
    // parentCatName:"",
    thirdSubCat:"",
    thirdSubCatId:"",
    // category:"",
    countInStock:"",
    rating:"",
    isFeatured:false,
    discount:"",
    proCatRam:[],
    size:[],
    productWeight:[],
  })
  const onChangeFile = async (e, apiEndPoint) => {
    try {
      // setPreview([])
     const files = e.target.files
    setuploading(true)
  const formData1 = new FormData();
  
  for(let i = 0 ; i < files.length; i++){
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
          // setPreview(res?.data?.images)
          if (res?.data?.images?.length > 0) {
                setPreview((prev) => [...prev, ...res.data.images]);
                setFormData((prev) => ({
              ...prev,
              images: [...prev.images, ...res.data.images], 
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
      const res = await deleteImages(`/api/product/deleteImage?img=${image}`);
      console.log(res.data);
  
      if (res.data?.result?.result === "ok") {
        //  Then remove from preview state so <img> doesn't show
        setPreview((prev) => prev.filter((_, i) => i !== index));
  
        //  Also update formData images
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
  const setPreviewFun = (previewArr) => {
    setPreview(previewArr)
    setFormData(()=>({
      ...preview,
      images:previewArr
    }))
  };
  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setProductImage(e.target.files[0]);
    }
  };
  const navigate = useNavigate();
const onChangeInput = (e) =>{
    const {name , value} = e.target
         setFormData((prev)=>{
              return {
                ...prev,
                [name]: value
              }
            })
          }
  
const handleChangeProCat = (e)=>{
  setProductCategory(e.target.value);
  formData.catId = e.target.value
}
const selectCatByName = (name)=>{
   formData.catName = name}
const handleChangeProSubCat = (e)=>{
  setProductSubCategory(e.target.value);
  formData.subCatId = e.target.value
}
const selectSubCatByName = (name)=>{
   formData.subCat = name}
const handleChangeProThirdCat = (e)=>{
  setProductThirdLevelCategory(e.target.value);
  formData.thirdSubCatId = e.target.value
}
const selectThirdCatByName = (name)=>{
   formData.thirdSubCat = name}
const handleChangeIsFeatured = (e)=>{
   setIsFeatured(e.target.value);
   formData.isFeatured = e.target.value

}   
// const handleChangeProRams = (e)=>{
//   const{
//     target:{value},
//   } = e;
//   setProductRams(typeof value === "string" ? value.split(",") : value )
//   formData.proCatRam= value
//   // setProductRams(e.target.value)

// }
const handleChangeProRams = (e) => {
  const { target: { value } } = e;
  const selected = typeof value === "string" ? value.split(",") : value;

  setProductRams(selected);

  setFormData((prev) => ({
    ...prev,
    proCatRam: selected,  // ✅ Properly updates state
  }));
};

const handleChangeProWeight =(e)=>{
  const{
    target:{value},
  } = e;
  setProductWeight(typeof value === "string" ? value.split(",") : value )
    formData.productWeight= value

}
const handleChangeProSize =(e)=>{
const{
    target:{value},
  } = e;
  setProductSize(typeof value === "string" ? value.split(",") : value )
    formData.size= value

}
const handleChangeProRating = (e)=>{
  setFormData(()=>(
     {
          ...formData,
        rating: e.target.value
     }
  ))
}
const handleSubmit = (e) => {
    e.preventDefault();
postData(`/api/product/createProduct`,formData).then((res)=>{
console.log(res)
if(res?.error === false){
  context.alertBox("success", res?.message)
// navigate("/products")
}
})    
  };
  // Mock data for categories, brands, rams, etc.
  const categories = ['Electronics', 'Fashion', 'Groceries'];
  const subCategories = {
    'Electronics': ['Smartphones', 'Laptops', 'Wearables'],
    'Fashion': ['Men\'s Clothing', 'Women\'s Clothing'],
    'Groceries': ['Fruits', 'Vegetables'],
  };
  const thirdLevelCategories = {
    'Smartphones': ['Android', 'iOS'],
    'Laptops': ['Windows', 'Mac'],
  };
  const brands = ['Samsung', 'Apple', 'Dell'];
  const rams = ['4GB', '8GB', '16GB', '32GB'];
  const weights = ['Light', 'Medium', 'Heavy'];
  const sizes = ['Small', 'Medium', 'Large', 'XL'];

  const availableSubCategories = subCategories[productCategory] || [];
  const availableThirdLevelCategories = thirdLevelCategories[productSubCategory] || [];

  return (
     <section className="bg-white shadow-md !p-6 rounded-lg w-full mx-auto">
      <div className="flex justify-between items-center !mb-6">
        <h3 className="text-2xl font-semibold text-gray-800">Add Product</h3>
        <Button
          variant="outlined"
          onClick={onBackClick}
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
          <FormControl fullWidth variant="outlined" margin="normal" required>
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
            required
            sx={{ borderRadius: '8px' }}
          />
          {/* <FormControl fullWidth variant="outlined" margin="normal">
            <InputLabel>Product Brand</InputLabel>
            <Select
              value={productBrand}
              label="Product Brand"
              onChange={(e) => setProductBrand(e.target.value)}
              sx={{ borderRadius: '8px' }}
            >
              <MenuItem value=""><em>Select Brand</em></MenuItem>
              {brands.map((brand) => (
                <MenuItem key={brand} value={brand}>{brand}</MenuItem>
              ))}
            </Select>
          </FormControl> */}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
          <TextField
            label="Product Discount"
            variant="outlined"
            type="number"
           name='discount'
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
            name="product-rating"
            defaultValue={1}
            // value={productRating}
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
            {/* <input id="product-image-upload" type="file" className="hidden" onChange={handleFileChange} /> */}
             <input
              id="product-image-upload"
              type="file"
              accept="image/*"
              className="hidden"
              // onChange={onChangeFile}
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
            Add Product
          </Button>
        </div>
      </form>


      
    </section>
  );
}



 

export default AddProductPage