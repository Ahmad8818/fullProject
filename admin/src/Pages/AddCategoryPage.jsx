import React, { useState } from 'react'
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { Button, TextField, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';


const AddCategoryPage = ({ onBackClick }) => {

    const [categoryName, setCategoryName] = useState('');
  const [categoryImage, setCategoryImage] = useState(null);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setCategoryImage(e.target.files[0]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Adding new category:', { categoryName, categoryImage });
    // In a real application, you would send this data to a server.
    // Reset form after submission
    setCategoryName('');
    setCategoryImage(null);
    onBackClick(); // Go back to the category list after submission
  };

  return (
    <section className="bg-white shadow-md !p-6 rounded-lgw-full mx-auto">
      <div className="flex justify-between items-center !mb-6">
        <h3 className="text-2xl font-semibold text-gray-800">Add New Category</h3>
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
          label="Category Name"
          variant="outlined"
          margin="normal"
          value={categoryName}
          onChange={(e) => setCategoryName(e.target.value)}
          required
          sx={{ borderRadius: '8px' }}
        />
        <Typography variant="body1" sx={{ mt: 2, mb: 1 }}>
          Category Image
        </Typography>
        <div className="flex items-center justify-center w-[40%]  ">
          <label
            htmlFor="dropzone-file"
            className="flex flex-col items-center justify-center w-full h-40 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100"
          >
            <div className="flex flex-col items-center justify-center !pt-5 !pb-6">
              <CloudUploadIcon sx={{ fontSize: 40, color: 'text.secondary' }} />
              <p className="!mb-2 text-sm text-gray-500">
                <span className="font-semibold">Click to upload</span> or drag and drop
              </p>
              <p className="text-xs text-gray-500">SVG, PNG, JPG or GIF (MAX. 800x400px)</p>
            </div>
            <input id="dropzone-file" type="file" className="hidden" onChange={handleFileChange} />
          </label>
        </div>
        {categoryImage && (
          <div className="!mt-4 !p-4 border border-gray-200 rounded-lg">
            <Typography variant="subtitle1">Selected file: {categoryImage.name}</Typography>
          </div>
        )}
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
            mt: 4,
          }}
        >
          Add New Category
        </Button>
      </form>
    </section>
  )
}

export default AddCategoryPage


