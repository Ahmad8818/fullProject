import React, { useState } from 'react'

import { Button, IconButton, Checkbox, Rating, FormControl, InputAdornment, InputLabel, MenuItem, Paper, Select, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField } from '@mui/material';

import SearchIcon from '@mui/icons-material/Search';
import EditIcon from '@mui/icons-material/Edit'; // For edit action
import DeleteIcon from '@mui/icons-material/Delete'; // For delete action



const ProductsSection = ({ onAddProductClick })=> {
  const [categoryFilter, setCategoryFilter] = useState('');
  const [subCategoryFilter, setSubCategoryFilter] = useState('');
  const [thirdLevelSubCategoryFilter, setThirdLevelSubCategoryFilter] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
const products = [
    {
      id: 1,
      image: 'https://placehold.co/40x40/E0F2F7/000000?text=P1',
      name: 'JEWAR trendy jewellery set for girls',
      subText: 'lightweight j... JEWAR',
      category: 'Jewellery',
      subCategory: 'Necklaces', // Added for example
      originalPrice: '₹7,999.00',
      currentPrice: '₹6,999.00',
      sales: 0,
      stock: 200,
      rating: 4.5,
    },
    {
      id: 2,
      image: 'https://placehold.co/40x40/E0F2F7/000000?text=P2',
      name: 'VINDAA Classic Gold Plated Bangle Set',
      subText: 'for Women an... Vindaa',
      category: 'Jewellery',
      subCategory: 'Bangles', // Added for example
      originalPrice: '₹699.00',
      currentPrice: '₹599.00',
      sales: 0,
      stock: 250,
      rating: 4.0,
    },
    {
      id: 3,
      image: 'https://placehold.co/40x40/E0F2F7/000000?text=P3',
      name: 'ZENEME Silver Plated White Round AD-Studded Maang',
      subText: 'Zeneme',
      category: 'Jewellery',
      subCategory: 'Maang Tika', // Added for example
      originalPrice: '₹2,419.00',
      currentPrice: '₹2,000.00',
      sales: 0,
      stock: 200,
      rating: 5.0,
    },
    {
      id: 4,
      image: 'https://placehold.co/40x40/E0F2F7/000000?text=P4',
      name: 'VIBRANCE Jewellery set , Necklace Set',
      subText: 'Har Set, Pa... VIBRANCE',
      category: 'Jewellery',
      subCategory: 'Necklaces', // Added for example
      originalPrice: '₹6,999.00',
      currentPrice: '₹5,999.00',
      sales: 0,
      stock: 1500,
      rating: 4.5,
    },
    {
      id: 5,
      image: 'https://placehold.co/40x40/E0F2F7/000000?text=P4',
      name: 'VIBRANCE Jewellery set , Necklace Set',
      subText: 'Har Set, Pa... VIBRANCE',
      category: 'Jewellery',
      subCategory: 'Necklaces', // Added for example
      originalPrice: '₹6,999.00',
      currentPrice: '₹5,999.00',
      sales: 0,
      stock: 1500,
      rating: 4.5,
    },
    {
      id: 6,
      image: 'https://placehold.co/40x40/E0F2F7/000000?text=P4',
      name: 'VIBRANCE Jewellery set , Necklace Set',
      subText: 'Har Set, Pa... VIBRANCE',
      category: 'Jewellery',
      subCategory: 'Necklaces', // Added for example
      originalPrice: '₹6,999.00',
      currentPrice: '₹5,999.00',
      sales: 0,
      stock: 1500,
      rating: 4.5,
    },
  ];
  return (
    <section className="bg-white shadow-md !p-6 rounded-lg">
      <div className="flex justify-between items-center !mb-6">
        <h3 className="text-2xl font-semibold text-gray-800">Products</h3>
        <Button
          variant="contained"
          onClick={onAddProductClick}
          sx={{
            bgcolor: '#2563EB', // blue-600
            '&:hover': {
              bgcolor: '#1D4ED8', // blue-700
            },
            py: 1,
            px: 2,
            fontWeight: 'bold',
            borderRadius: '8px',
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
            textTransform: 'none',
          }}
        >
          ADD PRODUCT
        </Button>
      </div>

      {/* Product Filters and Search */}
      <div className="grid grid-cols-1 md:grid-cols-4 !gap-4 !mb-6">
        <FormControl fullWidth variant="outlined" size="small">
          <InputLabel id="category-by-label">Category By</InputLabel>
          <Select
            labelId="category-by-label"
            id="category-by"
            value={categoryFilter}
            label="Category By"
            onChange={(e) => setCategoryFilter(e.target.value)}
            sx={{ borderRadius: '8px' }}
          >
            <MenuItem value=""><em>None</em></MenuItem>
            <MenuItem value="Electronics">Electronics</MenuItem>
            <MenuItem value="Clothing">Clothing</MenuItem>
             <MenuItem value="Jewellery">Jewellery</MenuItem>
          </Select>
        </FormControl>

        <FormControl fullWidth variant="outlined" size="small">
          <InputLabel id="sub-category-by-label">Sub Category By</InputLabel>
          <Select
            labelId="sub-category-by-label"
            id="sub-category-by"
            value={subCategoryFilter}
            label="Sub Category By"
            onChange={(e) => setSubCategoryFilter(e.target.value)}
            sx={{ borderRadius: '8px' }}
          >
            <MenuItem value=""><em>None</em></MenuItem>
            <MenuItem value="Smartphones">Smartphones</MenuItem>
            <MenuItem value="Laptops">Laptops</MenuItem>
             <MenuItem value="Necklaces">Necklaces</MenuItem> {/* Added for example */}
            <MenuItem value="Bangles">Bangles</MenuItem> {/* Added for example */}
            <MenuItem value="Maang Tika">Maang Tika</MenuItem> {/* Added for example */}
          </Select>
        </FormControl>

        <FormControl fullWidth variant="outlined" size="small">
          <InputLabel id="third-level-sub-category-by-label">Third Level Sub Category By</InputLabel>
          <Select
            labelId="third-level-sub-category-by-label"
            id="third-level-sub-category-by"
            value={thirdLevelSubCategoryFilter}
            label="Third Level Sub Category By"
            onChange={(e) => setThirdLevelSubCategoryFilter(e.target.value)}
            sx={{ borderRadius: '8px' }}
          >
            <MenuItem value=""><em>None</em></MenuItem>
            <MenuItem value="Android">Android</MenuItem>
            <MenuItem value="iOS">iOS</MenuItem>
          </Select>
        </FormControl>

        <TextField
          fullWidth
          variant="outlined"
          size="small"
          placeholder="Search here..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
            sx: { borderRadius: '8px' },
          }}
        />
      </div>

      {/* Product Table */}
<div className="overflow-x-auto">
  <table className="min-w-full text-sm text-left text-gray-700">
    <thead className="bg-gray-100 text-gray-700 text-xs uppercase">
      <tr>
        <th className="!px-4 !py-3"><input type="checkbox" /> PRODUCT</th>
        <th className="!px-4 !py-3">CATEGORY</th>
        <th className="!px-4 !py-3">SUB CATEGORY</th>
        <th className="!px-4 !py-3">PRICE</th>
        <th className="!px-4 !py-3">SALES</th>
        <th className="!px-4 !py-3">STOCK</th>
        <th className="!px-4 !py-3">RATING</th>
        <th className="!px-4 !py-3">ACTION</th>
      </tr>
    </thead>
  </table>

  {/* Scrollable body */}
  <div className="max-h-64 overflow-y-auto ">
    <table className="min-w-full text-sm text-left text-gray-700">
      <tbody>
        {products.map((product) => (
          <tr key={product.id} className="border-b">
            <td className="!px-4 !py-2 flex items-center gap-2">
              <input type="checkbox" />
              <img src={product.image} alt={product.name} className="w-10 h-10 rounded-full" />
              <div className="!ml-2">
                <p className="text-sm font-medium">{product.name}</p>
                <p className="text-xs text-gray-500">{product.subText}</p>
              </div>
            </td>
            <td className="!px-4 !py-2">{product.category}</td>
            <td className="!px-4 !py-2">{product.subCategory}</td>
            <td className="!px-4 !py-2">
              <span className="line-through text-xs text-gray-400">{product.originalPrice}</span><br />
              <span className="font-semibold">{product.currentPrice}</span>
            </td>
            <td className="!px-4 !py-2">{product.sales} sale</td>
            <td className="!px-4 !py-2">{product.stock}</td>
            <td className="!px-4 !py-2">
              <Rating name={`product-rating-${product.id}`} value={product.rating} precision={0.5} readOnly size="small" />
            </td>
            <td className="!px-4 !py-2">
              <button className="text-blue-600 hover:underline !mr-2"> <EditIcon fontSize="small" /></button>
              <button className="text-red-600 hover:underline"> <DeleteIcon fontSize="small" /></button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</div>


     
    </section>
  );
}


export default ProductsSection


          

