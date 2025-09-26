import React, { useContext, useEffect, useState } from "react";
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
 import { FaPlus, FaSearch, FaEdit, FaTrashAlt, FaStar, FaRegStar } from 'react-icons/fa';
import {  deleteAllData, deleteData, getData } from "../utils/api";
import { Link, useNavigate, useParams } from "react-router-dom";
import { myContext } from "../App";
import { TbEyeShare } from "react-icons/tb";

const ProductsSection = ({ onAddProductClick }) => {
  const [formData,setFormData] = useState([])
  const [products, setProducts] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState("");
  const navigate = useNavigate()
  const [subCategoryFilter, setSubCategoryFilter] = useState("");
  const [thirdLevelSubCategoryFilter, setThirdLevelSubCategoryFilter] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [sortedIds, setSortedIds] = useState([]);

  const context = useContext(myContext)
  const {id} = useParams();
const [del , setDel] = useState(false)
// useEffect(()=>{
// getProducts();
// // getAllProducts();
// },[])
const getProducts = async () => {
  getData("/api/product/getAllProduct").then((res)=>{
    setProducts(res?.products || []);
    
})
}
const getAllProducts = async () => {
  getData("/api/product/getAllProduct").then((res)=>{
    let productArr = []
    if(res?.success === true){
      for(let i = 0 ; i < res?.products?.length; i++ ){
        productArr[i] = res?.products[i];
        productArr[i].checked = false;

      }
setProducts(productArr || []);
console.log("check Box",productArr)

    }
})
}
useEffect(()=>{
  getAllProducts();
},[])

const handleSelectAll = (e) => {
    const isChecked = e.target.checked
    const updateItems = products.map((p)=>({
        ...p ,
        checked: isChecked,
      }
    ));
    setProducts(updateItems)   
    if(isChecked){
      const ids = updateItems.map((items)=> items._id).sort((a, b)=> a - b);
      // const ids = updateItems.map((item) => String(item._id)).sort((a, b) => a - b);

      console.log(ids)
      setSortedIds(ids)
    }else{
      setSortedIds([])
    }
  };

  
  
  // Filtering logic done
  const filteredProducts = products?.filter((p) => {
    return (
      (categoryFilter === "" || p.catId === categoryFilter) &&
      (subCategoryFilter === "" || p.subCatId === subCategoryFilter) &&
      (searchQuery === "" ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description?.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  });

  // Select all toggle done
//   const handleSelectAll = (e) => {
    
//     if (e.target.checked) {
//       setSelectedProducts(filteredProducts.map((p) => p._id));
// console.log( "selectet",selectedProducts)
      
       
      
//     } else {
//       setSelectedProducts([]);
//     }
//   };
  

  
// done
  // const handleSelectOne = (id) => {
  //   setSelectedProducts((prev) =>
  //     prev.includes(id) ? prev.filter((pid) => pid !== id) : [...prev, id]
  //   );
  // };
  const handleSelectOne = (e, id ,  index) => {
    const updateItems = products.map((item)=>
    item._id === id ? {...item,checked : !item.checked} :item
    )
    setProducts(updateItems)
const selectedIds = updateItems
.filter((item)=>item.checked)
.map((item)=>item._id)
.sort((a,b)=>a - b)
setSortedIds(sortedIds)
console.log(selectedIds)


  };
  
// done
  const handleEdit = (productId) => {

        navigate(`/editProduct/${productId}`);

  };
// done
  const handleDelete = (id) => {
    deleteData(`/api/product/${id}`).then((res)=>{

      getProducts();
      // context.alertBox("")
    })
  };
const handleDeleteAll = async () => {
  if (sortedIds.length === 0) {
    alert("No products selected");
    return;
  }

  
  try {
   deleteAllData(`/api/product/deleteAllProduct`, {ids : sortedIds }).then((res)=>{
   getProducts();
   setSortedIds([]);
    });
    
  } catch (err) {
    console.error(err);
    // alert("Error deleting products");
  }
};
// const handleChangeProCat = (e) => {
//     const selectedId = e.target.value;
//     setCategoryFilter(selectedId);
//     // setFormData((prev) => ({
//     //   ...prev,
//     //   catId: selectedId,
//     // }));
//     // setFormData((prev) => ({
//     //   ...prev,
//     //   category: selectedId,
//     // }));
//     getData(`/api/product/getAllProductBYCatId/${selectedId}`).then((res)=>{
//  if(res?.success){ // <-- FIX: use success
//       setProducts(res?.products || []);
//     } else {
//       setProducts([]); // clear products if no match
//     }
//     })
//   };
 const handleChangeProCat = async (e) => {
  const selectedId = e.target.value;
  setCategoryFilter(selectedId);

  if (!selectedId) {
    getProducts(); 
    return;
  }

  const res = await getData(`/api/product/getAllProductBYCatId/${selectedId}`);
  if (res?.success) {
    setProducts(res?.products || []);
  } else {
    setProducts([]);
  }
};

  const selectCatByName = (name) =>
    setFormData((prev) => ({ ...prev, catName: name }));
const handleChangeProSubCat = async (e) => {
    const selectedId = e.target.value;
     setSubCategoryFilter(selectedId);
     if (!selectedId) {
    getProducts(); 
    return;
  }

  const res = await getData(`/api/product/getAllProductBYSubCatId/${selectedId}`);
  if (res?.success) {
    setProducts(res?.products || []);
  } else {
    setProducts([]);
  }
    
  };

  const selectSubCatByName = (name) =>
    setFormData((prev) => ({ ...prev, subCat: name }));

  const handleChangeProThirdCat = async (e)  => {
    const selectedId = e.target.value;
     setThirdLevelSubCategoryFilter(selectedId);
      if (!selectedId) {
    getProducts(); 
    return;
  }

  const res = await getData(`/api/product/getAllProductByThirdLevelCatId/${selectedId}`);
  if (res?.success) {
    setProducts(res?.products || []);
  } else {
    setProducts([]);
  }
    
  };

  const selectThirdCatByName = (name) =>
    setFormData((prev) => ({ ...prev, thirdSubCat: name }));

  return (

<div className="bg-white shadow-md !p-6 rounded-lg">
  <div className="flex justify-end gap-4 items-center">
    <div className="flex  justify-end items-end  !mb-6">
        {/* <h3 className="text-2xl font-bold text-gray-800">Products</h3> */}
       
{sortedIds.length !== 0 && (
  <button
    onClick={handleDeleteAll}
    className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
  >
    Delete Selected ({sortedIds?.length})
  </button>
)}
       
       
        
      </div>
    <div className="flex  justify-end items-end  !mb-6">
        {/* <h3 className="text-2xl font-bold text-gray-800">Products</h3> */}
        <button
          className="flex items-center justify-end  !space-x-2 !px-4 !py-2 bg-blue-600 text-white font-bold rounded-md hover:bg-blue-700 transition-colors shadow-md text-sm"
        onClick={()=> navigate("/products/add")}
        >
          <FaPlus />
          <span>ADD PRODUCT</span>
        </button>
      </div>

  </div>
  
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <FormControl fullWidth variant="outlined" margin="normal" required>
          <InputLabel>Product Category</InputLabel>
              {
                context?.catData?.length !== 0 && 
                <Select
                  value={categoryFilter}
                  label="Product Category"
                  onChange={handleChangeProCat}
                  sx={{ borderRadius: '8px' }}
                >
                {context?.catData?.map((cat , index) => (
                  <MenuItem 
                  // onClick={()=>selectCatByName(cat?.name)}
                   key={index} value={cat?._id}>{cat?.name}</MenuItem>
                ))}
                </Select>
                  }
        </FormControl>
       <FormControl fullWidth variant="outlined" margin="normal" >
                   <InputLabel>Product Sub Category</InputLabel>
                   { 
                   context?.catData?.children !== 0 && 
                   <Select
                     value={subCategoryFilter}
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
        
       
          <FormControl fullWidth variant="outlined" margin="normal">
            <InputLabel>Product Third Level Category</InputLabel>
            { 
            context?.catData?.children !== 0 && 
            <Select
              value={thirdLevelSubCategoryFilter}
              label="Product ThirdSub Category"
              onChange={ handleChangeProThirdCat}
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
        <div className="relative ">
          <label className="block text-sm font-medium text-gray-700 mb-1 opacity-0">Search</label>
          <div className="relative   rounded-md shadow-sm">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FaSearch className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="text"
              
              placeholder="Search here..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-10 pr-3 py-3  text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-sm text-left text-gray-700 table-auto">
          <thead className="bg-gray-100 text-gray-700 text-xs uppercase">
            <tr>
              <th className="px-6 py-3">
                 <input
                 className="mr-2"
                  type="checkbox"
                  // checked={
                  //   filteredProducts?.length > 0 &&
                  //   selectedProducts?.length === filteredProducts.length
                    
                  // }
                  checked={products?.length > 0 ? products.every((item)=>item.checked) : false }
                  onChange={handleSelectAll}
                />
                PRODUCT
              </th>
              <th className="px-6 py-3">CATEGORY</th>
              <th className="px-6 py-3">SUB CATEGORY</th>
              <th className="px-6 py-3">PRICE</th>
              <th className="px-6 py-3">SALES</th>
              <th className="px-6 py-3">STOCK</th>
              <th className="px-6 py-3">RATING</th>
              <th className="px-6 py-3">ACTION</th>
            </tr>
          </thead>
          <tbody>
            {  filteredProducts?.map((product, index) => (
              <tr key={product._id} className="border-b-2 border-gray-200">
                <td className="px-6 py-4 flex items-center gap-4">
                  <input
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      type="checkbox"
                      // checked={selectedProducts.includes(product._id)}
                      checked={product.checked === true ? true :false}

                      onChange={(e) => handleSelectOne(e, product._id , index)}
                    />
                  <img
                   src={product.images?.[0] || "https://placehold.co/40x40?text=No+Img"}
                    alt={product.name}
                     className="w-10 h-10 rounded-full" />
                  <div>
                    <p className="text-sm font-medium text-gray-900 line-clamp-1">{product?.name}</p>
                    <p className="text-xs text-gray-500">{product?.brand}</p>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-600">{product.catName}</td>
                <td className="px-6 py-4 text-gray-600">{product.subCat || '-'}</td>
                <td className="px-6 py-4">
                  <span className="line-through text-xs text-gray-400">{product.oldPrice}</span>
                  <br />
                  <span className="font-semibold text-gray-800">{product.price}</span>
                </td>
                <td className="px-6 py-4 text-gray-600">{product.sales} sale</td>
                <td className="px-6 py-4 text-gray-600">{product.countInStock}</td>
                <td className="px-6 py-4">
                  <Rating
                      value={product.rating}
                       precision={0.5}
                       readOnly
                       size="small"
                     />
                 
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex space-x-2">
                    <button
                      className="text-gray-500 hover:text-blue-600 transition-colors"
                      onClick={() => handleEdit(product._id)}
                    >
                      <FaEdit size={16} />
                    </button>
                    <Link to={`/productDetail/${product?._id}`}
                      className="text-gray-500 hover:text-green-600 transition-colors"
                      // onClick={() => handleEdit(product._id)}
                      // onClick={() => navigate("/productDetail/4455")}

                    >
                      <TbEyeShare size={20} className="bold " />
                    </Link>
                    <button
                      className="text-gray-500 hover:text-red-600 transition-colors"
                      onClick={() => handleDelete(product._id)}
                    >
                      <FaTrashAlt size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filteredProducts?.length === 0 && (
              <tr>
                <td colSpan={8} className="text-center py-6 text-gray-500">
                  No products found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>

  

  );
};

export default ProductsSection;





