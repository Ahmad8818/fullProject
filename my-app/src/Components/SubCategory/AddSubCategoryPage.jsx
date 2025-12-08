import React, { useContext, useEffect, useState } from 'react';
import {Button,FormControl,MenuItem,Select,TextField,} from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { getData, postData } from '../../utils/api';
import { myContext } from '../../App';
import { useNavigate } from 'react-router-dom';

const AddSubCategoryPage = ({ onBackClick }) => {
const context = useContext(myContext)
const navigate = useNavigate()
const [loading, setIsLoading] = useState(false);
const [subloading, setIsSubLoading] = useState(false);

const [preview,setPreview] =  useState([])
  const [formData, setFormData] = useState({
    name:"",
    parentCatName:null,
    parentId:null,
  })
  const [formData2, setFormData2] = useState({
    name:"",
    parentCatName:null,
    parentId:null,
  })
  const [mainCategory, setMainCategory] = useState('');
  const [subCategory, setSubCategory] = useState('');

const onChangeInput = (e) =>{
    const {name , value} = e.target
    const catId = mainCategory;
    setMainCategory(catId)
         setFormData((prev)=>{
              return {
                ...prev,
                [name]: value
              }
            })
          }
          const onChangeInput2 = (e) =>{
    const {name , value} = e.target
    const catId = subCategory;
    setSubCategory(catId)
         setFormData2((prev)=>{
              return {
                ...prev,
                [name]: value
              }
            })
          }

const handleChangeProductCat = (e) => {
  const selectedId = e.target.value;
  setMainCategory(selectedId);
  setFormData(prev => ({
    ...prev,
    parentId: selectedId
  }));
};
const handleChangeSubCat = (e) => {
  const selectedId = e.target.value;
  setSubCategory(selectedId);
  setFormData2(prev => ({
    ...prev,
    parentId: selectedId
  }));
};
const selectCatFun = (catName) => {
  setFormData(prev => ({
    ...prev,
    parentCatName: catName
  }));
};
const selectSubCatFun = (catName) => {
  setFormData2(prev => ({
    ...prev,
    parentCatName: catName
  }));
};
//todo:test
const handleSubmitSubCategory = async (e) => {
  e.preventDefault();
  setIsLoading(true);

  if (!formData.name.trim()) {
    alertBox("error", "Please enter category name");
    setIsLoading(false);
    return;
  }

  if (!mainCategory) {
    alertBox("error", "Please select a Product category");
    setIsLoading(false);
    return;
  }

  try {
    const res = await postData(`/api/category/createCategory`, formData);
    if (res?.success) {
      alertBox("success", res?.message || "Subcategory created successfully");
      onBackClick();
      context?.getCat();
    } else {
      alertBox("error", res?.message || "Failed to create subcategory");
    }
  } catch (error) {
    console.error("Error creating subcategory:", error);
    alertBox("error", "Something went wrong");
  } finally {
    setIsLoading(false);
  }
};

const handleSubmitThirdLevelCategory = async (e) => {
  e.preventDefault();
  setIsSubLoading(true);

  if (!formData2.name.trim()) {
    alertBox("error", "Please enter category name");
    setIsSubLoading(false);
    return;
  }

  if (!subCategory) {
    alertBox("error", "Please select a Product category");
    setIsSubLoading(false);
    return;
  }

  try {
    const res = await postData(`/api/category/createCategory`, formData2);
    if (res?.success) {
      alertBox("success", res?.message || "Third-level category created successfully");
      onBackClick();
      context?.getCat();
    } else {
      alertBox("error", res?.message || "Failed to create category");
    }
  } catch (error) {
    console.error("Error creating third-level category:", error);
    alertBox("error", "Something went wrong");
  } finally {
    setIsSubLoading(false);
  }
};

  // // Sub Category Submit
  // const handleSubmitSubCategory = (e) => {
  //   e.preventDefault();
  //    setIsLoading(true);
  //       if(formData.name === ""){
           
  //         alertBox("error", "please enter category name ")
  //       setIsLoading(false);
  //         return false
    
  //       }
  //       if(mainCategory === ""){
           
  //       alertBox("error", "please select Product category ")
  //       setIsLoading(false);
    
  //         return false
    
  //       }
  //   postData(`/api/category/createCategory` , formData).then((res)=>{
    
    
  //   setIsLoading(false)
  //   onBackClick()
  //   })
  //   context?.getCat()
  // };

  // // Third Level Category Submit
  // const handleSubmitThirdLevelCategory = (e) => {
  //    e.preventDefault();
  //    setIsSubLoading(true);
  //       if(formData2.name === ""){
           
  //         alertBox("error", "please enter category name ")
  //       setIsSubLoading(false);
  //         return false
    
  //       }
  //       if(subCategory === ""){
           
  //       alertBox("error", "please select Product category ")
  //       setIsSubLoading(false);
    
  //         return false
    
  //       }
  //   postData(`/api/category/createCategory` , formData2).then((res)=>{
    
    
  //   setIsSubLoading(false)
  //   onBackClick()

  //   // Navigate("/subCategoriesShow")
  //   })
  //   context?.getCat()
  // };

  // Available sub-categories by main category
  const subCategoriesForThirdLevel = {
    Fashion: ["Men's Clothing", "Women's Clothing"],
    Electronics: ['Smart Watch', 'Laptops', 'Smartphones'],
    Bags: ['Handbags', 'Backpacks'],
    Footwear: ['Shoes', 'Sandals'],
    Groceries: ['Fruits', 'Vegetables'],
    Beauty: ['Skincare', 'Makeup'],
  };

  const thirdLevelCategories = subCategoriesForThirdLevel[mainCategory] || [];

  return (
    <section className="bg-white shadow-md p-6 rounded-lg max-w-full mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-2xl font-semibold text-gray-800">
          Add New Sub Category
        </h3>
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
          <h4 className="text-xl font-semibold text-gray-700 mb-4">
            Add Sub Category
          </h4>
          <form onSubmit={handleSubmitSubCategory}>
            <FormControl fullWidth margin="normal" required>
              <h6 className='!pb-1'>product Category</h6>

              <Select
                labelId="main-category-label"
                id="main-category"
                value={mainCategory}
                onChange={handleChangeProductCat}
              >
                {
                  context?.catData?.length !== 0 && context?.catData?.map((item,index)=>{
                    return(
                <MenuItem onClick={()=>selectCatFun(item.name)} key={index} value={item._id}>{item?.name}</MenuItem>

                    )
                  })
                }
                
              </Select>
            </FormControl>

            <TextField
              fullWidth
              label="Sub Category Name"
              variant="outlined"
              margin="normal"
              value={formData.name}
              onChange={onChangeInput}
              name="name"
              required
            />

            <Button
              type="submit"
              variant="contained"
              startIcon={<CloudUploadIcon />}
              sx={{
                bgcolor: '#2563EB',
                '&:hover': { bgcolor: '#1D4ED8' },
                py: 1.5,
                px: 3,
                fontWeight: 'bold',
                borderRadius: '8px',
                mt: 4,
              }}
            >
              PUBLISH AND VIEW
            </Button>
          </form>
        </div>

        {/* Add Third Level Category Form */}
        <div className="flex-1 p-4 border border-gray-200 rounded-lg shadow-sm">
          <h4 className="text-xl font-semibold text-gray-700 mb-4">
            Add Third Level Category
          </h4>
          <form onSubmit={handleSubmitThirdLevelCategory}>
            {/* <FormControl fullWidth margin="normal" required>
              <h6 className='!pb-1'>product Category</h6>
             
              <Select
                labelId="third-level-main-category-label"
                id="third-level-main-category"
                value={mainCategory}
                onChange={(e) => setMainCategory(e.target.value)}
              >
                
                {
                  context?.catData?.length !== 0 && context?.catData?.map((item,index)=>{
                    return(
                <MenuItem onClick={()=>selectCatFun(item.name)} key={index} value={item._id}>{item?.name}</MenuItem>

                    )
                  })
                }
                
              </Select>
            </FormControl> */}

            <FormControl fullWidth margin="normal" required>
              <h6 className='!pb-1'>Sub Category Name</h6>

              
              <Select
                labelId="third-level-sub-category-label"
                id="third-level-sub-category"
                value={subCategory}
                onChange={handleChangeSubCat}
              >
                
                {
                  context?.catData?.length !== 0 && context?.catData?.map((item,index)=>{
                   return(
                      item?.children?.length !==0 &&  item?.children?.map((subCat , index)=>{
                      return(
                       <MenuItem onClick={()=>selectSubCatFun(subCat.name)} key={index} value={subCat._id}>{subCat?.name}</MenuItem>

                      )
                    })
                    )
                 
                    
                  })
                }
              </Select>
            </FormControl>

            <TextField
              fullWidth
              label="Third Level Category Name"
              variant="outlined"
              margin="normal"
              value={formData2.name}
              name="name"
              onChange={onChangeInput2}
              required
            />

            <Button
              type="submit"
              variant="contained"
              startIcon={<CloudUploadIcon />}
              sx={{
                bgcolor: '#2563EB',
                '&:hover': { bgcolor: '#1D4ED8' },
                py: 1.5,
                px: 3,
                fontWeight: 'bold',
                borderRadius: '8px',
                mt: 4,
              }}
            >
              {
                
                subloading === true ? <p>wait...</p>
                :
                <>
              PUBLISH AND VIEW
                 </>
              }
            </Button>
          </form>
        </div>
      </div>
    </section>
  );



};

export default AddSubCategoryPage;


