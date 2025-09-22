import React, { useState } from 'react'
import Rating from '@mui/material/Rating';
import  Button  from '@mui/material/Button';
import QuantityBox from '../../Components/QuantityBox';
import { IoCartOutline } from "react-icons/io5";
import { FaRegHeart } from "react-icons/fa";
import { IoIosGitCompare } from "react-icons/io";


const ProductContent = () => {
const [productActionInd, setProductActionInd] = useState(null)


  return (
    <>
    
     <h1 className=' text-[24px] font-[600] !mb-2 text-[#000000d0]  '>
          Men Comfort Cuban Collar Solid Polycotton Casual Shirt
     </h1>
     <div className="flex items-center gap-3">
         <span className=' text-[13px] text-gray-400 '>
          Brand : <span className='font-[500] opacity-75 text-[black] '>Campus Sutra</span>
         </span>
            <Rating name="size-small" readOnly defaultValue={4} size="small" />
         <span className=' text-[13px] cursor-pointer '>Review(4)</span>
         
     </div>
     <div className="flex items-center gap-5 !mb-0  !mt-4 ">
          <span className="oldPrice line-through text-gray-500 font-[500] text-[18px] ">$58.00</span>
          <span className="Price text-[#ff5252] font-[600]  text-[22px] ">$58.00</span>
            <span>Available In Stock: <span className='text-[#059c05e8] font-bold text-[15px]  '>8486 Items</span></span>
         
        </div>
        <p className='!mt-3 !pr-10 !mb-5'>
          Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,
          when an unknown printer took a galley of type and scrambled it to make a type 
          specimen book.
          
        </p>
        <div className="flex items-center gap-3">
          <span className='text-[16px]  text-[#000000ce] '>Size :</span>
          {/* size */}
          <div className="flex items-center gap-1  actions "> 
            <Button
             className={`${productActionInd === 0 ? '!bg-[#ff5252] !text-white   ': '' }  `}
             onClick={()=>setProductActionInd(0)} >
                s
            </Button>
            <Button 
            className={`${productActionInd === 1 ? '!bg-[#ff5252] !text-white   ': '' }  `} 
            onClick={()=>setProductActionInd(1)} >
              m
            </Button>
            <Button 
            className={`${productActionInd === 2 ? '!bg-[#ff5252] !text-white   ': '' }  `} 
            onClick={()=>setProductActionInd(2)} >
              l
            </Button>
            <Button 
            className={`${productActionInd === 3 ? '!bg-[#ff5252] !text-white   ': '' }  `} 
            onClick={()=>setProductActionInd(3)} >
              Xl
            </Button>
          </div>

        </div>
       
          <p className='text-[14px] !mt-4 text-[#000000ce] '  > Free Shipping (Est. Delivery Time 2-3 Days)</p>
        <div className="flex items-center !mt-4 gap-4 ">
          <div className="qtyBoxWrapper w-[70px] ">
            <QuantityBox/>
          </div>
            <Button className='btn-org flex gap-2 !text-[12px] !font-bold' >
               <IoCartOutline className='!text-[25px]  ' />
               Add to Cart
            </Button>
               
        </div>
        
         <div className="flex items-center gap-4 !mt-8 text-[#000000c5]  ">
        <span className=' cursor-pointer link flex items-center gap-3 text-[15px] font-[500] '>
           <FaRegHeart className=' text-[20px] text-[#000000dc] ' /> Add to Wishlist
        </span>
        <span className=' cursor-pointer link flex items-center gap-3 text-[15px] font-[500] '> 
          <IoIosGitCompare className=' text-[20px] text-[#000000dc]'/>Add to Compare
        </span>

    </div>
    
    
    </>
  )
}

export default ProductContent