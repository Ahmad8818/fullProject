import React, { useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import { Button, Switch, TextField, Typography } from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { useNavigate } from "react-router-dom";

const AddHomeBannerPage = () => {
  const [bannerTitle, setBannerTitle] = useState("");
  const [bannerImage, setBannerImage] = useState(null);
  const [showBannerImagesToggle, setShowBannerImagesToggle] = useState(false);

  const navigate = useNavigate();

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setBannerImage(e.target.files[0]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Adding new banner:", {
      bannerTitle,
      bannerImage,
      showBannerImagesToggle,
    });

    // Reset fields
    setBannerTitle("");
    setBannerImage(null);
    setShowBannerImagesToggle(false);

    // ✅ Redirect to banners list
    navigate("/banners");
  };

  return (
    <section className="bg-white shadow-md !p-6 rounded-lg w-full mx-auto">
      <div className="flex justify-between items-center !mb-6">
        <h3 className="text-2xl font-semibold text-gray-800">Add New Banner</h3>
        <Button
          variant="outlined"
          onClick={() => navigate("/banners")} // ✅ navigate instead of onBackClick
          sx={{
            py: 1,
            px: 2,
            borderRadius: "8px",
            textTransform: "none",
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

        {/* Image Upload */}
        <div className="flex items-center justify-center w-48 h-48 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 mb-6">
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
            className="hidden"
            onChange={handleFileChange}
          />
        </div>

        {/* Preview Selected Image */}
        {bannerImage && (
          <div className="mt-4 p-4 border border-gray-200 rounded-lg">
            <Typography variant="subtitle1">
              Selected file: {bannerImage.name}
            </Typography>
          </div>
        )}

        {/* Banner Title */}
        <TextField
          fullWidth
          label="Banner Title"
          variant="outlined"
          margin="normal"
          value={bannerTitle}
          onChange={(e) => setBannerTitle(e.target.value)}
          required
          sx={{ borderRadius: "8px" }}
        />

        {/* Submit */}
        <Button
          type="submit"
          variant="contained"
          startIcon={<AddIcon />}
          sx={{
            bgcolor: "#2563EB",
            "&:hover": {
              bgcolor: "#1D4ED8",
            },
            py: 1.5,
            px: 3,
            fontWeight: "bold",
            borderRadius: "8px",
            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
            textTransform: "none",
            mt: 4,
          }}
        >
          ADD NEW BANNER
        </Button>
      </form>
    </section>
  );
};

export default AddHomeBannerPage;
