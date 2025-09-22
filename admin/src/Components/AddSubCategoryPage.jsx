import React, { useState } from 'react'
import { Button, FormControl, InputLabel, MenuItem, Select, TextField, Typography } from '@mui/material';

import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import AddIcon from '@mui/icons-material/Add';
const AddSubCategoryPage = ({ onBackClick }) => {
     const [mainCategory, setMainCategory] = useState('');
  const [subCategoryName, setSubCategoryName] = useState('');
 const [thirdLevelCategoryName, setThirdLevelCategoryName] = useState('');

   const handleSubmitSubCategory = (e) => {
    e.preventDefault();
    console.log('Adding new sub category:', { mainCategory, subCategoryName });
    setMainCategory('');
    setSubCategoryName('');
    onBackClick();
  };
const subCategoriesForThirdLevel = {
    'Fashion': ['Men\'s Clothing', 'Women\'s Clothing'],
    'Electronics': ['Smart Watch', 'Laptops', 'Smartphones'],
    'Bags': ['Handbags', 'Backpacks'],
    'Footwear': ['Shoes', 'Sandals'],
    'Groceries': ['Fruits', 'Vegetables'],
    'Beauty': ['Skincare', 'Makeup'],
  };

  const thirdLevelCategories = subCategoriesForThirdLevel[mainCategory] || [];

   const handleSubmitThirdLevelCategory = (e) => {
    e.preventDefault();
    console.log('Adding new third level category:', { mainCategory, subCategoryName, thirdLevelCategoryName });
    setMainCategory('');
    setSubCategoryName('');
    setThirdLevelCategoryName('');
    onBackClick();
  };

  return (
 <section className="bg-white shadow-md !p-6 rounded-lg max-w-full mx-auto">
      <div className="flex justify-between items-center !mb-6">
        <h3 className="text-2xl font-semibold text-gray-800">Add New Sub Category</h3>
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
      <div className="flex flex-col md:flex-row gap-8">
        {/* Add Sub Category Form */}
        <div className="flex-1 p-4 border border-gray-200 rounded-lg shadow-sm">
          <h4 className="text-xl font-semibold text-gray-700 mb-4">Add Sub Category</h4>
          <form onSubmit={handleSubmitSubCategory}>
            <FormControl fullWidth variant="outlined" margin="normal" required sx={{ borderRadius: '8px' }}>
              <InputLabel id="main-category-label">Product Category</InputLabel>
              <Select
                labelId="main-category-label"
                id="main-category"
                value={mainCategory}
                label="Product Category"
                onChange={(e) => setMainCategory(e.target.value)}
              >
                <MenuItem value=""><em>Select Main Category</em></MenuItem>
                <MenuItem value="Fashion">Fashion</MenuItem>
                <MenuItem value="Electronics">Electronics</MenuItem>
                <MenuItem value="Bags">Bags</MenuItem>
                <MenuItem value="Footwear">Footwear</MenuItem>
                <MenuItem value="Groceries">Groceries</MenuItem>
                <MenuItem value="Beauty">Beauty</MenuItem>
              </Select>
            </FormControl>
            <TextField
              fullWidth
              label="Sub Category Name"
              variant="outlined"
              margin="normal"
              value={subCategoryName}
              onChange={(e) => setSubCategoryName(e.target.value)}
              required
              sx={{ borderRadius: '8px' }}
            />
            <Button
              type="submit"
              variant="contained"
              startIcon={<CloudUploadIcon />}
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
                mt: 4,
              }}
            >
              PUBLISH AND VIEW
            </Button>
          </form>
        </div>

        {/* Add Third Level Category Form */}
        <div className="flex-1 p-4 border border-gray-200 rounded-lg shadow-sm">
          <h4 className="text-xl font-semibold text-gray-700 mb-4">Add Third Level Category</h4>
          <form onSubmit={handleSubmitSubCategory}>
            <FormControl fullWidth variant="outlined" margin="normal" required sx={{ borderRadius: '8px' }}>
              <InputLabel id="third-level-category-label">Product Category</InputLabel>
              <Select
                 labelId="third-level-main-category-label"
                id="third-level-main-category"
                value={mainCategory}
                label="Product Category"
                onChange={(e) => setMainCategory(e.target.value)}
              >
                <MenuItem value=""><em>Select Main Category</em></MenuItem>
                <MenuItem value="Fashion">Fashion</MenuItem>
                <MenuItem value="Electronics">Electronics</MenuItem>
                <MenuItem value="Bags">Bags</MenuItem>
                <MenuItem value="Footwear">Footwear</MenuItem>
                <MenuItem value="Groceries">Groceries</MenuItem>
                <MenuItem value="Beauty">Beauty</MenuItem>
              </Select>
            </FormControl>
            <FormControl fullWidth variant="outlined" margin="normal" required sx={{ borderRadius: '8px' }}>
              <InputLabel id="third-level-sub-category-label">Sub Category Name</InputLabel>
              <Select
                labelId="third-level-sub-category-label"
                id="third-level-sub-category"
                value={subCategoryName}
                label="Sub Category Name"
                onChange={(e) => setSubCategoryName(e.target.value)}
              >
                 <MenuItem value=""><em>Select Sub Category</em></MenuItem>
                {thirdLevelCategories.map((cat) => (
                  <MenuItem key={cat} value={cat}>{cat}</MenuItem>
                ))}
              </Select>
            </FormControl>
            <TextField
              fullWidth
              label="Third Level Category Name"
              variant="outlined"
              margin="normal"
              value={thirdLevelCategoryName}
              onChange={(e) => setThirdLevelCategoryName(e.target.value)}
              required
              sx={{ borderRadius: '8px' }}
            />
            <Button
              type="submit"
              variant="contained"
              startIcon={<CloudUploadIcon />}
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
                mt: 4,
              }}
            >
              PUBLISH AND VIEW
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}


//    <section className="bg-white shadow-md !p-6 rounded-lg w-full mx-auto">
//       <div className="flex justify-between items-center !mb-6">
//         <h3 className="text-2xl font-semibold text-gray-800">Add New Sub Category</h3>
//         <Button
//           variant="outlined"
//           onClick={onBackClick}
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
//       <div className="flex flex-col md:flex-row gap-8">
//         {/* Add Sub Category Form */}
//         <div className="flex-1 p-4 border border-gray-200 rounded-lg shadow-sm">
//           <h4 className="text-xl font-semibold text-gray-700 mb-4">Add Sub Category</h4>


//       <form onSubmit={handleSubmit}>
//         <FormControl fullWidth variant="outlined" margin="normal" required sx={{ borderRadius: '8px' }}>
//           <InputLabel id="main-category-label">Product Category</InputLabel>
//           <Select
//             labelId="main-category-label"
//             id="main-category"
//             value={mainCategory}
//             label="Product Category"
//             onChange={(e) => setMainCategory(e.target.value)}
//           >
//             <MenuItem value=""><em>Select Main Category</em></MenuItem>
//             <MenuItem value="Fashion">Fashion</MenuItem>
//             <MenuItem value="Electronics">Electronics</MenuItem>
//             <MenuItem value="Bags">Bags</MenuItem>
//             <MenuItem value="Footwear">Footwear</MenuItem>
//             <MenuItem value="Groceries">Groceries</MenuItem>
//             <MenuItem value="Beauty">Beauty</MenuItem>
//           </Select>
//         </FormControl>
//         <TextField
//           fullWidth
//           label="Sub Category Name"
//           variant="outlined"
//           margin="normal"
//           value={subCategoryName}
//           onChange={(e) => setSubCategoryName(e.target.value)}
//           required
//           sx={{ borderRadius: '8px' }}
//         />
//         Product
//             </div>
            
//            {/* Add Third Level Category Form */}
//         <div className="flex-1 p-4 border border-gray-200 rounded-lg shadow-sm">
//           <h4 className="text-xl font-semibold text-gray-700 mb-4">Add Third Level Category</h4>
//           <form onSubmit={handleSubmit}>
//             <FormControl fullWidth variant="outlined" margin="normal" required sx={{ borderRadius: '8px' }}>
//               <InputLabel id="third-level-category-label">Product Category</InputLabel>
//               <Select
//                 labelId="third-level-category-label"
//                 id="third-level-category"
//                 value={mainCategory}
//                 label="Product Category"
//                 onChange={(e) => setMainCategory(e.target.value)}
//               >
//                 <MenuItem value=""><em>Select Main Category</em></MenuItem>
//                 <MenuItem value="Fashion">Fashion</MenuItem>
//                 <MenuItem value="Electronics">Electronics</MenuItem>
//                 <MenuItem value="Bags">Bags</MenuItem>
//                 <MenuItem value="Footwear">Footwear</MenuItem>
//                 <MenuItem value="Groceries">Groceries</MenuItem>
//                 <MenuItem value="Beauty">Beauty</MenuItem>
//               </Select>
//             </FormControl>
//             <FormControl fullWidth variant="outlined" margin="normal" required sx={{ borderRadius: '8px' }}>
//               <InputLabel id="third-level-sub-category-label">Sub Category Name</InputLabel>
//               <Select
//                 labelId="third-level-sub-category-label"
//                 id="third-level-sub-category"
//                 value={subCategoryName}
//                 label="Sub Category Name"
//                 onChange={(e) => setSubCategoryName(e.target.value)}
//               >
//                  <MenuItem value=""><em>Select Sub Category</em></MenuItem>
//                 {thirdLevelCategories.map((cat) => (
//                   <MenuItem key={cat} value={cat}>{cat}</MenuItem>
//                 ))}
//               </Select>
//             </FormControl>
//         <Button
//           type="submit"
//           variant="contained"
//           startIcon={<CloudUploadIcon />}
//           sx={{
//             bgcolor: '#2563EB',
//             '&:hover': {
//               bgcolor: '#1D4ED8',
//             },
//             py: 1.5,
//             px: 3,
//             fontWeight: 'bold',
//             borderRadius: '8px',
//             boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
//             textTransform: 'none',
//             mt: 4,
//           }}
//         >
//          PUBLISH AND VIEW
//         </Button>
//       </form>
//        </div>
//       </div>
//     </section>
//  )
//}

export default AddSubCategoryPage