 

import React, { useState, useContext } from 'react';
import { DefaultEditor } from 'react-simple-wysiwyg';
import { useNavigate } from 'react-router-dom';
import { myContext } from '../../App';
import { CiCircleRemove } from "react-icons/ci";
import CircularProgress from '@mui/material/CircularProgress';
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { Button, Switch, TextField, Typography } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { deleteImages, postData, postImages } from '../../utils/api';

const AddBlog = () => {
  const [showBannerImagesToggle, setShowBannerImagesToggle] = useState(false);
  const [loading, setIsLoading] = useState(false);
  const [preview, setPreview] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [formData, setFormData] = useState({
    images: [],
    title: "",
    description: ""
  });

  const context = useContext(myContext);
  const navigate = useNavigate();

  const onChangeInput = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const onChangeFile = async (e, apiEndPoint) => {
    try {
      const files = e.target.files;
      setUploading(true);
      const formData1 = new FormData();

      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        if (file && ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'].includes(file.type)) {
          formData1.append('images', file);
          const res = await postImages(apiEndPoint, formData1);
          if (res?.data?.images?.length > 0) {
            setPreview((prev) => [...prev, ...res.data.images]);
            setFormData((prev) => ({
              ...prev,
              images: [...prev.images, ...res.data.images]
            }));
          }
        } else {
          context?.alertBox("error", "Please select valid jpg/png/webp images.");
          setUploading(false);
          return;
        }
      }
      setUploading(false);
    } catch (error) {
      console.log(error);
      setUploading(false);
    }
  };

  const removeImage = async (image, index) => {
    try {
      const res = await deleteImages(`/api/blog/deleteImage?img=${image}`);
      if (res.data?.result?.result === "ok") {
        setPreview((prev) => prev.filter((_, i) => i !== index));
        setFormData((prev) => ({
          ...prev,
          images: prev.images.filter((_, i) => i !== index),
        }));
      }
    } catch (error) {
      console.error("Error deleting image:", error);
    }
  };

  const onchangeDescription = (e) => {
    setFormData((prev) => ({ ...prev, description: e.target.value }));
  };
//todo:test
const handleSubmit = async (e) => {
  e.preventDefault();
  setIsLoading(true);

  if (preview.length === 0) {
    context?.alertBox("error", "Please select at least one image.");
    setIsLoading(false);
    return;
  }

  try {
    const res = await postData(`/api/blog/createBlog`, formData);
    if (res?.error !== true) {
      context?.alertBox("success", res?.message || "Blog created successfully");
      navigate("/blogs");
    } else {
      context?.alertBox("error", res?.message || "Failed to create blog");
    }
  } catch (error) {
    console.error("Error creating blog:", error);
    context?.alertBox("error", "An unexpected error occurred");
  } finally {
    setIsLoading(false);
  }
};

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   setIsLoading(true);

  //   if (preview.length === 0) {
  //     context?.alertBox("error", "Please select at least one image.");
  //     setIsLoading(false);
  //     return;
  //   }

  //   const res = await postData(`/api/blog/createBlog`, formData);
  //   if (res) navigate("/blogs");
  //   setIsLoading(false);
  // };

  return (
    <section className="bg-white shadow-md !p-4 sm:!p-6 rounded-lg w-full mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 !mb-6">
        <h3 className="text-xl sm:text-2xl font-semibold text-gray-800">Add New Blog</h3>
        <Button
          variant="outlined"
          onClick={() => navigate("/blogs")}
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

      <form onSubmit={handleSubmit} className="!space-y-6">
        {/* Toggle */}
        <div className="flex justify-between items-center">
          <Typography variant="body1">Banner Images</Typography>
          <Switch
            checked={showBannerImagesToggle}
            onChange={(e) => setShowBannerImagesToggle(e.target.checked)}
          />
        </div>

        {/* Blog Title */}
        <TextField
          fullWidth
          label="Blog Title"
          variant="outlined"
          name="title"
          value={formData.title}
          onChange={onChangeInput}
          required
          sx={{ borderRadius: "8px" }}
        />

        {/* Description */}
        <div className="h-[300px]">
          <DefaultEditor
            value={formData.description}
            onChange={onchangeDescription}
            style={{ height: "40vh" }}
          />
        </div>

        {/* Image Upload */}
        <div className="flex justify-center">
          <label
            htmlFor="blog-image-upload"
            className="flex flex-col items-center justify-center w-full sm:w-64 h-44 sm:h-48 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition"
          >
            <CloudUploadIcon sx={{ fontSize: 40, color: "text.secondary" }} />
            <p className="mt-2 text-sm text-gray-500">
              {uploading ? "Uploading..." : "Upload Images"}
            </p>
          </label>
          <input
            id="blog-image-upload"
            type="file"
            className="hidden"
            onChange={(e) => onChangeFile(e, "/api/blog/uploadBlogImages")}
            multiple
          />
        </div>

        {/* Image Preview */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mt-4">
          {preview.map((image, index) => (
            <div key={index} className="relative">
              <CiCircleRemove
                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full text-lg cursor-pointer hover:bg-red-600 transition"
                onClick={() => removeImage(image, index)}
              />
              <img
                src={image}
                alt="Blog Preview"
                className="w-full h-28 object-cover rounded-md shadow-sm"
              />
            </div>
          ))}
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          variant="contained"
          startIcon={loading ? null : <AddIcon />}
          disabled={loading}
          sx={{
            bgcolor: "#2563EB",
            "&:hover": { bgcolor: "#1D4ED8" },
            py: 1.5,
            px: 3,
            fontWeight: "bold",
            borderRadius: "8px",
            textTransform: "none",
            width: { xs: "100%", sm: "auto" },
          }}
        >
          {loading ? <CircularProgress size={24} /> : "Add New Blog"}
        </Button>
      </form>
    </section>
  );
};

export default AddBlog;
