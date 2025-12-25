// import productModel from "../Models/productModel.js";
// import { callGemini, generateProductAI } from "../services/aiService.js";
// import { productPrompt } from "../Utils/prompt.js";

// export const generateProductAI = async (req, res) => {
//   try {
//     const { productId, language } = req.body;

//     const product = await productModel.findById(productId);
//     if (!product) return res.status(404).json({ message: "Product not found" });

//     const prompt = productPrompt({
//       name: product.name,
//       brand: product.brand,
//       catName: product.catName,
//       subCat: product.subCat,
//       price: product.price,
//       discount: product.discount,
//       description: product.description,
//       language,
//     });

//     const aiText = await generateProductAI(prompt);

//     res.status(200).json({
//       success: true,
//       aiContent: aiText,
//     });
//   } catch (error) {
//     res.status(500).json({ error: "AI generation failed" });
//   }
// };
import productModel from "../Models/productModel.js";
import { callGemini } from "../services/aiService.js";

export const generateProductAI = async (req, res) => {
  try {
    const { productId, language  } = req.body;

    const product = await productModel.findById(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    const aiData = await callGemini({
      name: product.name,
      brand: product.brand,
      catName: product.catName,
      subCat: product.subCat,
      price: product.price,
      discount: product.discount,
      language
    });

    res.status(200).json({
      success: true,
      data: aiData
    });
  } catch (error) {
    console.error("AI Error:", error);
    res.status(500).json({
      success: false,
      message: "AI generation failed",
      error:error
    });
  }
};
