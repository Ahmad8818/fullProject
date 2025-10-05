import React, { useState } from 'react'
import Rating from '@mui/material/Rating';
import  Button  from '@mui/material/Button';
import QuantityBox from '../../Components/QuantityBox';
import { IoCartOutline } from "react-icons/io5";
import { FaRegHeart } from "react-icons/fa";
import { IoIosGitCompare } from "react-icons/io";


const ProductContent = (props) => {
const [productActionInd, setProductActionInd] = useState(null)
const [productActionInd1, setProductActionInd1] = useState(null)
const [productActionInd2, setProductActionInd2] = useState(null)




  return (
    <>
    
     <h1 className=' text-[24px] font-[600] !mb-2 text-[#000000d0]  '>{props.item.name}</h1>
     <div className="flex items-center gap-3">
         <span className=' text-[13px] text-gray-400 '>
          Brand : <span className='font-[500] opacity-75 text-[black] '>{props.item.brand}</span>
         </span>
            {/* <Rating name="size-small" readOnly defaultValue={props?.item.rating } size="small" /> */}
         <span className=' text-[13px] cursor-pointer '>Review(4)</span>
         
     </div>
     <div className="flex items-center gap-5 !mb-0  !mt-4 ">
          <span className="oldPrice line-through text-gray-500 font-[500] text-[18px] ">{props.item.oldPrice}</span>
          <span className="Price text-[#ff5252] font-[600]  text-[22px] ">{props.item.price}</span>
            <span>Available In Stock: <span className='text-[#059c05e8] font-bold text-[15px]  '>{props.item.countInStock}</span></span>
         
        </div>
        <p className='!mt-3 !pr-10 !mb-5'>
         {props.item.description}
          
        </p>
        {
          props?.item?.proCatRam?.length !== 0 &&
         <div className="flex items-center gap-3 !mb-4">
          <span className='text-[16px]  text-[#000000ce] '>Ram :</span>

          <div className="flex items-center gap-1  actions "> 
            {
             props?.item?.proCatRam?.map((item,ind)=>{
              return(
                <>
                <Button
             className={`${productActionInd1 === ind ? '!bg-[#ff5252] !text-white   ': '' }  `}
             onClick={()=>setProductActionInd1(ind)} >
                {item}
            </Button>
                </>
                 
              )
             }) 
            }
            
          </div>

        </div>
        }
        {
          props?.item?.size?.length !==0 &&
         <div className="flex items-center gap-3 !mb-4">
          <span className='text-[16px]  text-[#000000ce] '>Size :</span>
          <div className="flex items-center gap-1  actions "> 
            {
             props?.item?.size?.map((item,ind)=>{
              return(
                 <Button
             className={`${productActionInd === ind ? '!bg-[#ff5252] !text-white   ': '' }  `}
             onClick={()=>setProductActionInd(ind)} >
                {item}
            </Button>
              )
             }) 
            }
            
          </div>

        </div>
        }
        {
          props?.item?.productWeight?.length !== 0 &&
         <div className="flex items-center gap-3 !mb-4">
          <span className='text-[16px]  text-[#000000ce] '>Weight :</span>
          <div className="flex items-center gap-1  actions "> 
            {
             props?.item?.productWeight?.map((item,ind)=>{
              return(
                 <Button
             className={`${productActionInd2 === ind ? '!bg-[#ff5252] !text-white   ': '' }  `}
             onClick={()=>setProductActionInd2(ind)} >
                {item}
            </Button>
              )
             }) 
            }
            
          </div>

        </div>
        }
        
       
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