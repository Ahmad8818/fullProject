import React, { useState } from "react";
import {
  Button,
  FormControl,
  InputAdornment,
  InputLabel,
  MenuItem,
  Rating,
  Select,
  TextField,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

const ProductsSection = ({ onAddProductClick }) => {
  const [categoryFilter, setCategoryFilter] = useState("");
  const [subCategoryFilter, setSubCategoryFilter] = useState("");
  const [thirdLevelSubCategoryFilter, setThirdLevelSubCategoryFilter] =
    useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProducts, setSelectedProducts] = useState([]);

  const products = [
    {
      id: 1,
      image: "https://placehold.co/40x40/E0F2F7/000000?text=P1",
      name: "JEWAR trendy jewellery set for girls",
      subText: "lightweight j... JEWAR",
      category: "Jewellery",
      subCategory: "Necklaces",
      originalPrice: "₹7,999.00",
      currentPrice: "₹6,999.00",
      sales: 0,
      stock: 200,
      rating: 4.5,
    },
    {
      id: 2,
      image: "https://placehold.co/40x40/E0F2F7/000000?text=P2",
      name: "VINDAA Classic Gold Plated Bangle Set",
      subText: "for Women an... Vindaa",
      category: "Jewellery",
      subCategory: "Bangles",
      originalPrice: "₹699.00",
      currentPrice: "₹599.00",
      sales: 0,
      stock: 250,
      rating: 4.0,
    },
    {
      id: 3,
      image: "https://placehold.co/40x40/E0F2F7/000000?text=P3",
      name: "ZENEME Silver Plated White Round AD-Studded Maang",
      subText: "Zeneme",
      category: "Jewellery",
      subCategory: "Maang Tika",
      originalPrice: "₹2,419.00",
      currentPrice: "₹2,000.00",
      sales: 0,
      stock: 200,
      rating: 5.0,
    },
  ];

  // Filtering logic
  const filteredProducts = products.filter((p) => {
    return (
      (categoryFilter === "" || p.category === categoryFilter) &&
      (subCategoryFilter === "" || p.subCategory === subCategoryFilter) &&
      (searchQuery === "" ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.subText.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  });

  // Select all toggle
  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedProducts(filteredProducts.map((p) => p.id));
    } else {
      setSelectedProducts([]);
    }
  };

  const handleSelectOne = (id) => {
    setSelectedProducts((prev) =>
      prev.includes(id) ? prev.filter((pid) => pid !== id) : [...prev, id]
    );
  };

  const handleEdit = (id) => {
    console.log("Edit product:", id);
  };

  const handleDelete = (id) => {
    console.log("Delete product:", id);
  };

  return (
    <section className="bg-white shadow-md !p-6 rounded-lg">
      <div className="flex justify-between items-center !mb-6">
        <h3 className="text-2xl font-semibold text-gray-800">Products</h3>
        <Button
          variant="contained"
          onClick={onAddProductClick}
          sx={{
            bgcolor: "#2563EB",
            "&:hover": { bgcolor: "#1D4ED8" },
            py: 1,
            px: 2,
            fontWeight: "bold",
            borderRadius: "8px",
            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
            textTransform: "none",
          }}
        >
          ADD PRODUCT
        </Button>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 !gap-4 !mb-6">
        <FormControl fullWidth size="small">
          <InputLabel id="category-label">Category By</InputLabel>
          <Select
            labelId="category-label"
            value={categoryFilter}
            label="Category By"
            onChange={(e) => setCategoryFilter(e.target.value)}
            sx={{ borderRadius: "8px" }}
          >
            <MenuItem value="">
              <em>None</em>
            </MenuItem>
            <MenuItem value="Electronics">Electronics</MenuItem>
            <MenuItem value="Clothing">Clothing</MenuItem>
            <MenuItem value="Jewellery">Jewellery</MenuItem>
          </Select>
        </FormControl>

        <FormControl fullWidth size="small">
          <InputLabel id="sub-category-label">Sub Category By</InputLabel>
          <Select
            labelId="sub-category-label"
            value={subCategoryFilter}
            label="Sub Category By"
            onChange={(e) => setSubCategoryFilter(e.target.value)}
            sx={{ borderRadius: "8px" }}
          >
            <MenuItem value="">
              <em>None</em>
            </MenuItem>
            <MenuItem value="Necklaces">Necklaces</MenuItem>
            <MenuItem value="Bangles">Bangles</MenuItem>
            <MenuItem value="Maang Tika">Maang Tika</MenuItem>
          </Select>
        </FormControl>

        <FormControl fullWidth size="small">
          <InputLabel id="third-level-label">Third Level Sub Category</InputLabel>
          <Select
            labelId="third-level-label"
            value={thirdLevelSubCategoryFilter}
            label="Third Level Sub Category"
            onChange={(e) => setThirdLevelSubCategoryFilter(e.target.value)}
            sx={{ borderRadius: "8px" }}
          >
            <MenuItem value="">
              <em>None</em>
            </MenuItem>
            <MenuItem value="Android">Android</MenuItem>
            <MenuItem value="iOS">iOS</MenuItem>
          </Select>
        </FormControl>

        <TextField
          fullWidth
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
            sx: { borderRadius: "8px" },
          }}
        />
      </div>

      {/* Product Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm text-left text-gray-700">
          <thead className="bg-gray-100 text-gray-700 text-xs uppercase">
            <tr>
              <th className="!px-4 !py-3">
                <input
                  type="checkbox"
                  checked={
                    filteredProducts.length > 0 &&
                    selectedProducts.length === filteredProducts.length
                  }
                  onChange={handleSelectAll}
                />{" "}
                PRODUCT
              </th>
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
        <div className="max-h-64 overflow-y-auto">
          <table className="min-w-full text-sm text-left text-gray-700">
            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id} className="border-b">
                  <td className="!px-4 !py-2 flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={selectedProducts.includes(product.id)}
                      onChange={() => handleSelectOne(product.id)}
                    />
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-10 h-10 rounded-full"
                    />
                    <div className="!ml-2">
                      <p className="text-sm font-medium">{product.name}</p>
                      <p className="text-xs text-gray-500">{product.subText}</p>
                    </div>
                  </td>
                  <td className="!px-4 !py-2">{product.category}</td>
                  <td className="!px-4 !py-2">{product.subCategory}</td>
                  <td className="!px-4 !py-2">
                    <span className="line-through text-xs text-gray-400">
                      {product.originalPrice}
                    </span>
                    <br />
                    <span className="font-semibold">{product.currentPrice}</span>
                  </td>
                  <td className="!px-4 !py-2">{product.sales} sale</td>
                  <td className="!px-4 !py-2">{product.stock}</td>
                  <td className="!px-4 !py-2">
                    <Rating
                      value={product.rating}
                      precision={0.5}
                      readOnly
                      size="small"
                    />
                  </td>
                  <td className="!px-4 !py-2">
                    <button
                      className="text-blue-600 hover:underline !mr-2"
                      onClick={() => handleEdit(product.id)}
                    >
                      <EditIcon fontSize="small" />
                    </button>
                    <button
                      className="text-red-600 hover:underline"
                      onClick={() => handleDelete(product.id)}
                    >
                      <DeleteIcon fontSize="small" />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredProducts.length === 0 && (
                <tr>
                  <td colSpan={8} className="text-center !py-6 text-gray-500">
                    No products found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
