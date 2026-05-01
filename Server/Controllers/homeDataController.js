import productModel from "../Models/productModel.js";
import categoryModel from "../Models/categoryModal.js";
import bannerModel from "../Models/bannerModel.js";
import bannerModelV1 from "../Models/bannerModelV1.js";
import homeSliderModel from "../Models/homeSliderModel.js";

export const getHomeData = async (req, res) => {
  try {
    const [
      slides,
      categories,
      banners,
      bannersV1,
      popularProducts,
      featuredProducts
    ] = await Promise.all([
      homeSliderModel.find().lean(),
      categoryModel.find().lean(),
      bannerModel.find().lean(),
      bannerModelV1.find().lean(),
      productModel.find().sort({ numReviews: -1, createdAt: -1 }).limit(10).populate("category").lean(),
      productModel.find({ isFeatured: true }).limit(10).populate("category").lean()
    ]);

    // Build category tree (same logic as categoryController)
    const categoryMap = {};
    categories.forEach(cat => {
      categoryMap[String(cat._id)] = { ...cat, children: [] };
    });

    const rootCategories = [];
    categories.forEach(cat => {
      if (cat.parentId) {
        categoryMap[String(cat.parentId)]?.children.push(categoryMap[String(cat._id)]);
      } else {
        rootCategories.push(categoryMap[String(cat._id)]);
      }
    });

    return res.status(200).json({
      success: true,
      slides,
      categories: rootCategories,
      banners,
      bannersV1,
      popularProducts,
      featuredProducts
    });
  } catch (error) {
    console.error("getHomeData error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch home data"
    });
  }
};
