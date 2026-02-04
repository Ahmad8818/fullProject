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
import Pagination from '@mui/material/Pagination';
import CircularProgress from '@mui/material/CircularProgress';
 import { FaPlus, FaSearch, FaEdit, FaTrashAlt, FaStar, FaRegStar } from 'react-icons/fa';
import {  deleteAllData, deleteData, getData } from "../utils/api";
import { Link, useNavigate, useParams } from "react-router-dom";
import { myContext } from "../App";
import { TbEyeShare } from "react-icons/tb";

const ProductsSection = () => {
  const [formData,setFormData] = useState([])
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
const [totalPages, setTotalPages] = useState(1);
const [perPage] = useState(10); // Set how many items you wa
  const [categoryFilter, setCategoryFilter] = useState("");
  const navigate = useNavigate()
  const [subCategoryFilter, setSubCategoryFilter] = useState("");
  const [thirdLevelSubCategoryFilter, setThirdLevelSubCategoryFilter] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortedIds, setSortedIds] = useState([]);
const [loading , setIsLoading]= useState(false)
  const context = useContext(myContext)
  const {id} = useParams();
//todo:test
const getProducts = async () => {
  try {
    const res = await getData("/api/product/getAllProduct");
    setProducts(res?.products || []);
  } catch (error) {
    console.error("Error fetching products:", error);
    setProducts([]);
  }
};

// const getAllProducts = async () => {
//   setIsLoading(true);
//   try {
//     const res = await getData("/api/product/getAllProduct");
//     if (res?.success && Array.isArray(res.products)) {
//       const productArr = res.products.map((product) => ({
//         ...product,
//         checked: false, // add checked property without mutating original
//       }));
//       setProducts(productArr);
//     } else {
//       setProducts([]);
//     }
//   } catch (error) {
//     console.error("Error fetching all products:", error);
//     setProducts([]);
//   } finally {
//     setIsLoading(false);
//   }
// };

const getAllProducts = async (page = 1) => {
  setIsLoading(true);
  try {
    // Pass page and perPage to the API
    const res = await getData(`/api/product/getAllProduct?page=${page}&perPage=${perPage}`);
    
    if (res?.success && Array.isArray(res.products)) {
      const productArr = res.products.map((product) => ({
        ...product,
        checked: false,
      }));
      
      setProducts(productArr);
      setTotalPages(res.totalPages); // Save total pages from backend
      setCurrentPage(res.page);     // Sync current page
    } else {
      setProducts([]);
    }
  } catch (error) {
    console.error("Error fetching products:", error);
    setProducts([]);
  } finally {
    setIsLoading(false);
  }
};

 
useEffect(()=>{
  getAllProducts(1);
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
      // const ids = updateItems.map((items)=> items._id).sort((a, b)=> a - b);
      const ids = updateItems.map((item) => String(item._id)).sort((a, b) => a - b);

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


  const handleSelectOne = (e, id ,  index) => {
    const updateItems = products.map((item)=>
    item._id === id ? {...item,checked : !item.checked} :item
    )
    setProducts(updateItems)
const selectedIds = updateItems
.filter((item)=>item.checked)
.map((item)=>item._id)
.sort((a,b)=>a - b)
setSortedIds(selectedIds)
console.log(selectedIds)


  };
  
// done
  const handleEdit = (productId) => {
             if(context.userData.role === 'Admin'){
                 navigate(`/editProduct/${productId}`);
         }else{
             context.alertBox('error','only Admin delete this message ')
           }

  };
// done
  const handleDelete = (id) => {
        if(context.userData.role === 'Admin'){
                 
    deleteData(`/api/product/${id}`).then((res)=>{
       setProducts(products.filter((p)=>p._id !== id))
      // getProducts();
    })
         }else{
             context.alertBox('error','only Admin delete this message ')
           }

  };
const handleDeleteAll = async () => {
  if (sortedIds.length === 0) {
    alert("No products selected");
    return;
  }
 try {
  if(context.userData.role === 'Admin'){
     await deleteAllData(`/api/product/deleteAllProduct`, {ids : sortedIds }).then((res)=>{
      getProducts();
      setSortedIds([]);
    });
         }else{
             context.alertBox('error','only Admin delete this message ')
           }

    
  } catch (err) {
    console.error(err);
    // alert("Error deleting products");
  }
};


 const handleChangeProCat = async (e) => {
  const selectedId = e.target.value;
  setCategoryFilter(selectedId);
setSubCategoryFilter("")
setThirdLevelSubCategoryFilter("")
  if (!selectedId) {
    getProducts(); 
    return;
  }
setIsLoading(true)
  const res = await getData(`/api/product/getAllProductBYCatId/${selectedId}`);
  if (res?.success) {
    setProducts(res?.products || []);
   setTimeout(()=>{
setIsLoading(false)
      },300)
  } else {
    setProducts([]);
  }
};

  const selectCatByName = (name) =>
    setFormData((prev) => ({ ...prev, catName: name }));
const handleChangeProSubCat = async (e) => {
    const selectedId = e.target.value;
     setSubCategoryFilter(selectedId);
     setCategoryFilter("")
     setThirdLevelSubCategoryFilter("")
     if (!selectedId) {
    getProducts(); 
    return;
  }
setIsLoading(true)

  const res = await getData(`/api/product/getAllProductBYSubCatId/${selectedId}`);
  if (res?.success) {
    setProducts(res?.products || []);
setTimeout(()=>{
setIsLoading(false)
      },300)

  } else {
    setProducts([]);
  }
    
  };

  const selectSubCatByName = (name) =>
    setFormData((prev) => ({ ...prev, subCat: name }));

  const handleChangeProThirdCat = async (e)  => {
    const selectedId = e.target.value;
     setThirdLevelSubCategoryFilter(selectedId);
     setCategoryFilter("")
     setSubCategoryFilter("")
      if (!selectedId) {
    getProducts(); 
    return;
  }
setIsLoading(true)

  const res = await getData(`/api/product/getAllProductByThirdLevelCatId/${selectedId}`);
  if (res?.success) {
    setProducts(res?.products || []);
    setTimeout(()=>{
setIsLoading(false)
      },300)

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
                      checked={product.checked === true ? true : false}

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
                  {
                    loading === true ?
                     <CircularProgress color="inherit"/>
                     :
                 <>  No products found. </>

                  }
                  
                </td>
              </tr>
            )}
          </tbody>
        </table>
        <div className="flex justify-center !mt-10 !mb-10">
  <Pagination 
    count={totalPages} 
    page={currentPage} 
    onChange={(event, value) => getAllProducts(value)} 
    color="primary"
    variant="outlined" 
    shape="rounded" 
  />
</div>
      </div>
    </div>

  

  );
};

export default ProductsSection;





