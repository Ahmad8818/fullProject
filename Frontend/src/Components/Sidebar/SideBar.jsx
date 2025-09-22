import React, { useState } from 'react'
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
const SideBar = () => {
  const  [isOpenCategoryFilter,setIsOpenCategoryFilter] = useState(true)
  const  [isOpenAvabilityFilter,setIsOpenAvabilityFilter] = useState(true)
  const  [isSizeFilter,setIsSizeFilter] = useState(true)


  return (
    <>
    <aside className='sideBar !py-8 '>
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
           <FormControlLabel control={<Checkbox size='small' />} label="Fashions" className='w-full' />
           <FormControlLabel control={<Checkbox size='small' />} label="Electronics"  className='w-full' />
           <FormControlLabel control={<Checkbox size='small' />} label="Bags"   className='w-full'/>
           <FormControlLabel control={<Checkbox size='small' />} label="FootWear"   className='w-full'/>
           <FormControlLabel control={<Checkbox size='small' />} label="Groceries"  className='w-full' />
           <FormControlLabel control={<Checkbox size='small' />} label="Beauty"   className='w-full'/>
           <FormControlLabel control={<Checkbox size='small' />} label="Wellness"  className='w-full' />
           <FormControlLabel control={<Checkbox size='small' />} label="Jewellery"   className='w-full'/>
           
        </div>
        </Collapse>
        {/* <CategoryCollapse/> */}
      </div>
         {/* Availibility */}
        <div className="box text-[#000000da] !mt-3 ">
        <h3 className=' w-full text-[16px] font-[600] !pr-5 flex items-center'>
          Avability
          <Button className= '!w-[30px] !h-[30px] !min-w-[30px] !rounded-full !ml-auto !text-[black] '
           onClick={()=>{setIsOpenAvabilityFilter(!isOpenAvabilityFilter)} }>
            {
              isOpenAvabilityFilter === true ? <FaAngleUp/> : <FaAngleDown />
            }
           
          </Button>
          </h3>
        <Collapse isOpened={isOpenAvabilityFilter}>
        <div className="scroll !px-3 relative -left-[10px] ">
           <FormControlLabel control={<Checkbox size='small' />} label="Available (17) " className='w-full' />
           <FormControlLabel control={<Checkbox size='small' />} label="inStock (14) "  className='w-full' />
           <FormControlLabel control={<Checkbox size='small' />} label="Not Available (1) "   className='w-full'/>
           
           
        </div>
        </Collapse>
        {/* <CategoryCollapse/> */}
      </div>
      {/* Size */}
       <div className="box text-[#000000da] !mt-3 ">
        <h3 className=' w-full text-[16px] font-[600] !pr-5 flex items-center'>
          Shop Category
          <Button className= '!w-[30px] !h-[30px] !min-w-[30px] !rounded-full !ml-auto !text-[black] '
           onClick={()=>{setIsSizeFilter(!isSizeFilter)} }>
            {
              isSizeFilter === true ? <FaAngleUp/> : <FaAngleDown />
            }
           
          </Button>
          </h3>
        <Collapse isOpened={isSizeFilter}>
        <div className="scroll !px-3 relative -left-[10px] ">
           <FormControlLabel control={<Checkbox size='small' />} label="Small" className='w-full' />
           <FormControlLabel control={<Checkbox size='small' />} label="medium"  className='w-full' />
           <FormControlLabel control={<Checkbox size='small' />} label="large"   className='w-full'/>
           <FormControlLabel control={<Checkbox size='small' />} label="XL"   className='w-full'/>
           <FormControlLabel control={<Checkbox size='small' />} label="XXL"  className='w-full' />
          
           
        </div>
        </Collapse>
        {/* <CategoryCollapse/> */}
      </div>
      {/* Price */}
       <div className="box text-[#000000da] !mt-3 ">
        <h3 className=' w-full text-[16px] font-[600] !pr-5 flex items-center'>
        Filter By  Price
         </h3>
        <RangeSlider className='!mt-5 ' />
        <div className="flex !pt-4 !pb-2">
         <span className='text-[13px]'>
        From: <strong className='text-[dark]'>Rs:100</strong>  
        </span >
         <span className='text-[13px] !ml-auto ' >
        From: <strong className='text-[dark]'>Rs:5000</strong>  
        </span>
        </div>
      </div>
      {/* rating */}
       <div className="box text-[#000000da] !mt-3   ">
        <h3 className=' w-full text-[16px] font-[600] !pr-5 flex items-center'>
        Filter By  Rating
         </h3>
        <div className="w-full">
            <Rating name="size-small" readOnly defaultValue={1} size="medium" />
        </div>
         <div className="w-full">
            <Rating name="size-small" readOnly defaultValue={2} size="medium" />
        </div>
         <div className="w-full">
            <Rating name="size-small" readOnly defaultValue={3} size="medium" />
        </div>
         <div className="w-full">
            <Rating name="size-small" readOnly defaultValue={4} size="medium" />
        </div>
         <div className="w-full">
            <Rating name="size-small" readOnly defaultValue={5} size="medium" />
        </div>
         
          
         
         
       
      </div>
    </aside>
    </>
  )
}

export default SideBar