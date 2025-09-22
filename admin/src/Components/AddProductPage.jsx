import React, { useState } from 'react'
import AddIcon from '@mui/icons-material/Add';
import { Button, FormControl, InputLabel, MenuItem, Rating, Select, TextField, Typography } from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
const AddProductPage = ({ onBackClick }) => {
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
  const [productRams, setProductRams] = useState('');
  const [productWeight, setProductWeight] = useState('');
  const [productSize, setProductSize] = useState('');
  const [productRating, setProductRating] = useState(0);
  const [productImage, setProductImage] = useState(null);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setProductImage(e.target.files[0]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Adding new product:', {
      productName,
      productDescription,
      productCategory,
      productSubCategory,
      productThirdLevelCategory,
      productPrice,
      productOldPrice,
      isFeatured,
      productStock,
      productBrand,
      productDiscount,
      productRams,
      productWeight,
      productSize,
      productRating,
      productImage,
    });
    // Reset form fields
    setProductName('');
    setProductDescription('');
    setProductCategory('');
    setProductSubCategory('');
    setProductThirdLevelCategory('');
    setProductPrice('');
    setProductOldPrice('');
    setIsFeatured(false);
    setProductStock('');
    setProductBrand('');
    setProductDiscount('');
    setProductRams('');
    setProductWeight('');
    setProductSize('');
    setProductRating(0);
    setProductImage(null);
    onBackClick();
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
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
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
          value={productDescription}
          onChange={(e) => setProductDescription(e.target.value)}
          required
          sx={{ borderRadius: '8px' }}
        />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
          <FormControl fullWidth variant="outlined" margin="normal" required>
            <InputLabel>Product Category</InputLabel>
            <Select
              value={productCategory}
              label="Product Category"
              onChange={(e) => setProductCategory(e.target.value)}
              sx={{ borderRadius: '8px' }}
            >
              <MenuItem value=""><em>Select Category</em></MenuItem>
              {categories.map((cat) => (
                <MenuItem key={cat} value={cat}>{cat}</MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl fullWidth variant="outlined" margin="normal" required>
            <InputLabel>Product Sub Category</InputLabel>
            <Select
              value={productSubCategory}
              label="Product Sub Category"
              onChange={(e) => setProductSubCategory(e.target.value)}
              sx={{ borderRadius: '8px' }}
              disabled={!productCategory}
            >
              <MenuItem value=""><em>Select Sub Category</em></MenuItem>
              {availableSubCategories.map((subCat) => (
                <MenuItem key={subCat} value={subCat}>{subCat}</MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl fullWidth variant="outlined" margin="normal">
            <InputLabel>Product Third Level Category</InputLabel>
            <Select
              value={productThirdLevelCategory}
              label="Product Third Level Category"
              onChange={(e) => setProductThirdLevelCategory(e.target.value)}
              sx={{ borderRadius: '8px' }}
              disabled={!productSubCategory}
            >
              <MenuItem value=""><em>Select Third Level Category</em></MenuItem>
              {availableThirdLevelCategories.map((thirdCat) => (
                <MenuItem key={thirdCat} value={thirdCat}>{thirdCat}</MenuItem>
              ))}
            </Select>
          </FormControl>
          <TextField
            label="Product Price"
            variant="outlined"
            type="number"
            value={productPrice}
            onChange={(e) => setProductPrice(e.target.value)}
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
            value={productOldPrice}
            onChange={(e) => setProductOldPrice(e.target.value)}
            margin="normal"
            sx={{ borderRadius: '8px' }}
          />
          <FormControl fullWidth variant="outlined" margin="normal">
            <InputLabel>Is Featured?</InputLabel>
            <Select
              value={isFeatured}
              label="Is Featured?"
              onChange={(e) => setIsFeatured(e.target.value === 'true')}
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
            value={productStock}
            onChange={(e) => setProductStock(e.target.value)}
            margin="normal"
            required
            sx={{ borderRadius: '8px' }}
          />
          <FormControl fullWidth variant="outlined" margin="normal">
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
          </FormControl>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
          <TextField
            label="Product Discount"
            variant="outlined"
            type="number"
            value={productDiscount}
            onChange={(e) => setProductDiscount(e.target.value)}
            margin="normal"
            sx={{ borderRadius: '8px' }}
          />
          <FormControl fullWidth variant="outlined" margin="normal">
            <InputLabel>Product RAMS</InputLabel>
            <Select
              value={productRams}
              label="Product RAMS"
              onChange={(e) => setProductRams(e.target.value)}
              sx={{ borderRadius: '8px' }}
            >
              <MenuItem value=""><em>Select RAM</em></MenuItem>
              {rams.map((ram) => (
                <MenuItem key={ram} value={ram}>{ram}</MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl fullWidth variant="outlined" margin="normal">
            <InputLabel>Product Weight</InputLabel>
            <Select
              value={productWeight}
              label="Product Weight"
              onChange={(e) => setProductWeight(e.target.value)}
              sx={{ borderRadius: '8px' }}
            >
              <MenuItem value=""><em>Select Weight</em></MenuItem>
              {weights.map((weight) => (
                <MenuItem key={weight} value={weight}>{weight}</MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl fullWidth variant="outlined" margin="normal">
            <InputLabel>Product Size</InputLabel>
            <Select
              value={productSize}
              label="Product Size"
              onChange={(e) => setProductSize(e.target.value)}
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
            value={productRating}
            onChange={(e, newValue) => setProductRating(newValue)}
            precision={0.5}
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
            <input id="product-image-upload" type="file" className="hidden" onChange={handleFileChange} />
          </div>
          {productImage && (
            <div className="mt-4 p-4 border border-gray-200 rounded-lg">
              <Typography variant="subtitle1">Selected file: {productImage.name}</Typography>
            </div>
          )}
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