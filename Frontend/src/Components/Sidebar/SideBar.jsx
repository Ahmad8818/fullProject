import React, { useContext, useEffect, useState } from 'react'
import CategoryCollapse from '../CategoryCollapse/CategoryCollapse'
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import {Collapse} from 'react-collapse';
import { FaAngleDown } from "react-icons/fa6";
import { FaAngleUp } from "react-icons/fa6";
import Button from '@mui/material/Button';
import RangeSlider from 'react-range-slider-input';
import 'react-range-slider-input/dist/style.css';
import Rating from '@mui/material/Rating';


import './Style.css'
import { myContext } from '../../App';
import { useLocation } from 'react-router-dom';
import { postData } from '../../utils/api';
import { MdOutlineFilterAlt } from "react-icons/md";
const SideBar = (props) => {
  const context = useContext(myContext)
  const  [isOpenCategoryFilter,setIsOpenCategoryFilter] = useState(true)
  const  [isOpenAvabilityFilter,setIsOpenAvabilityFilter] = useState(true)
  const  [isSizeFilter,setIsSizeFilter] = useState(true)
  const [price,setPrice]= useState(0, 60000)
  const location = useLocation()
  const [filters, setFiltrers]= useState({
    catId:[],
    subCatId:[],
    thirdSubCatId:[],
    minPrice:'',
    maxPrice:'',
    rating:'',
    page: 1,
    limit: 10,

  })
const handleCheckBoxChange = (field, value)=>{

   context?.setSearchData([]);

  const currentValues = filters[field] || []
  const updatedValues =  currentValues.includes(value) 
  ?
  currentValues.filter((item)=> item !== value)
  : 
  [...currentValues, value]
setFiltrers((prev)=>({
  ...prev,
  [field]:updatedValues
}))
if(field === "catId"){
 setFiltrers((prev)=>({
  ...prev,
  subCatId:[],
  thirdSubCatId:[],
})) 
}


}

useEffect(()=>{
 const url = window.location.href;
 const queeryParameter = new URLSearchParams(location.search);
if(url.includes("catId")){
  const categoryId = queeryParameter.get("catId")
  const catArr = [];
  catArr.push(categoryId);
  filters.catId = catArr;
  filters.subCatId = [];
  filters.thirdSubCatId = [];
  filters.rating = [];
   context?.setSearchData([]);



}
if(url.includes("subCatId")){
  const subCategoryId = queeryParameter.get("subCatId")
  const subCatArr = [];
  subCatArr.push(subCategoryId);
  filters.subCatId = subCatArr
  filters.catId = []
  filters.thirdSubCatId = []
  filters.rating = [];
   context?.setSearchData([]);



}
if(url.includes("thirdSubCatId")){
  const thirdSubCatId = queeryParameter.get("thirdSubCatId")
  const thirdCatArr = [];
  thirdCatArr.push(thirdSubCatId);
  filters.thirdSubCatId = thirdCatArr
  filters.catId = []
  filters.subCatId = []
  filters.rating = [];
   context?.setSearchData([]);



}

filters.page = 1;

setTimeout(()=>{
  filtersData();
},200)


},[location])
const filtersData =()=>{
  props?.setIsLoading(true)
  if(context?.searchData?.product?.length > 0){
    props?.setProductData(context?.searchData);
     props?.setIsLoading(false)
    props.setTotalPages(context?.searchData?.totalPages)
    window.scrollTo(0,0)
  }else{
postData(`/api/product/filter`, filters).then((res)=>{
    props.setProductData(res)
    props?.setIsLoading(false)
    props.setTotalPages(res?.totalPages)
    window.scrollTo(0,0)

  })
  }
  
}
useEffect(()=>{
  filters.page = props.page;
  filtersData();
},[filters, props.page])

useEffect(()=>{
 setFiltrers((prev)=>({
  ...prev,
  minPrice:price[0],
  maxPrice:price[1]
 }))
},[price])

  return (
    <>
    <aside className='sideBar !py-3 lg:!py-8  max-h-[58vh] lg:max-h-[70vh] overflow-y-scroll overflow-x-hidden  '>
     
      {/* Category */}
      <div className="box text-[#000000da] !mt-3 ">
        <h3 className=' w-full text-[16px] font-[600] !pr-5 flex items-center'>
          Shop Category
          <Button className= '!w-[30px] !h-[30px] !min-w-[30px] !rounded-full !ml-auto !text-[black] '
           onClick={()=>{setIsOpenCategoryFilter(!isOpenCategoryFilter)} }>
            {
              isOpenCategoryFilter === true ? <FaAngleUp/> : <FaAngleDown />
            }
           
          </Button>
          </h3>
        <Collapse isOpened={isOpenCategoryFilter}>
        <div className="scroll !px-3 relative -left-[10px] ">
          {
            context?.catData?.length !== 0 && context?.catData?.map((item, ind)=>{
              return(
           <FormControlLabel 
           key={ind}
           value={item?._id}
           control={<Checkbox  />} 
           checked={filters?.catId?.includes(item?._id)}
           label={item?.name}
           onChange={()=>{handleCheckBoxChange('catId',item?._id)}}
           className='w-full'
             />
              )
           

            }) 
          }
           
           
        </div>
        </Collapse>
        {/* <CategoryCollapse/> */}
      </div>
        
      
      {/* Price */}
       <div className="box text-[#000000da] !mt-3 ">
        <h3 className=' w-full text-[16px] font-[600] !pr-5 flex items-center'>
        Filter By  Price
         </h3>
        <RangeSlider 
        className='!mt-5 ' 
        value={price}
        onInput={setPrice}
        min={100}
        max={60000}
        step={5}
        />
        <div className="flex !pt-4 !pb-2">
         <span className='text-[13px]'>
        From: <strong className='text-[dark]'>{price[0]}</strong>  
        </span >
         <span className='text-[13px] !ml-auto ' >
        From: <strong className='text-[dark]'>{price[1]}</strong>  
        </span>
        </div>
      </div>
      {/* rating */}
       <div className="box text-[#000000da] !mt-3 !pl-2 lg:!pl-2  ">
        <h3 className=' w-full text-[16px] font-[600] !pr-5 flex items-center'>
        Filter By  Rating
         </h3>
         <div className="flex items-center"> 
          <FormControlLabel 
           key={5}
          //  value={item?._id}
           control={<Checkbox  />} 
           checked={filters?.rating?.includes(5)}
          //  label={item?.name}
           onChange={()=>{handleCheckBoxChange('rating',5)}}
           className='w-full'
             />
            <Rating name="rating" readOnly defaultValue={5} size="medium" />

             </div>
          <div className="flex items-center"> 
          <FormControlLabel 
           key={4}
          //  value={item?._id}
           control={<Checkbox  />} 
           checked={filters?.rating?.includes(4)}
          //  label={item?.name}
           onChange={()=>{handleCheckBoxChange('rating',4)}}
           className='w-full'
             />
            <Rating name="rating" readOnly defaultValue={4} size="medium" />

             </div>
          <div className="flex items-center"> 
          <FormControlLabel 
           key={3}
          //  value={item?._id}
           control={<Checkbox  />} 
           checked={filters?.rating?.includes(3)}
          //  label={item?.name}
           onChange={()=>{handleCheckBoxChange('rating',3)}}
           className='w-full'
             />
            <Rating name="rating" readOnly defaultValue={3} size="medium" />

             </div>
          <div className="flex items-center"> 
          <FormControlLabel 
           key={2}
          //  value={item?._id}
           control={<Checkbox  />} 
           checked={filters?.rating?.includes(2)}
          //  label={item?.name}
           onChange={()=>{handleCheckBoxChange('rating',2)}}
           className='w-full'
             />
            <Rating name="rating" readOnly defaultValue={2} size="medium" />

             </div>
          <div className="flex items-center"> 
          <FormControlLabel 
           key={1}
          //  value={item?._id}
           control={<Checkbox  />} 
           checked={filters?.rating?.includes(1)}
          //  label={item?.name}
           onChange={()=>{handleCheckBoxChange('rating',1)}}
           className='w-full'
             />
            <Rating name="rating" readOnly defaultValue={1} size="medium" />

             </div>
        
         
          
         
         
       
      </div>
      {/* <Button className='btn btn-org w-full flex lg:!hidden '
      onClick={()=>context?.setOpenFilter(false)}
      ><MdOutlineFilterAlt size={25}/> Filters</Button> */}
    </aside>
   <Button className='btn btn-org w-full flex lg:!hidden '
      onClick={()=>context?.setOpenFilter(false)}
      ><MdOutlineFilterAlt size={25}/> Filters</Button>
    </>
  )
}

export default SideBar