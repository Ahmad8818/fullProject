import React, { useContext } from 'react'
import './PopularProduct.css'
import { Link } from 'react-router-dom'
import Rating from '@mui/material/Rating';
import { FaRegHeart } from "react-icons/fa";
import { IoGitCompareOutline } from "react-icons/io5";
import { MdZoomOutMap } from "react-icons/md";

import Button from '@mui/material/Button';
import { myContext } from '../../App';

const ProductItems = (props) => {
  const productContext = useContext(myContext)
  return (
    <div className='productItems w-[210px] relative rounded-md shadow-lg hover:shadow-gray-300 overflow-hidden !m-4   border-1 border-[rgba(0,0,0,0.1)] '>
      <div className="imgWrapper group w-[100%]  relative  ">
        <Link to={`productDetail/${props?.item?._id}`}>
        <div className="img !h-[220px] !overflow-hidden ">
        <img className='!rounded-md w-full  ' 
        src={props?.item?.images[0]} 
        alt="product1"  />
        <img className='!rounded-md w-full !overflow-hidden !absolute top-0 left-0 
         opacity-0 group-hover:opacity-100 transition-all duration-800 h-[215px] group-hover:scale-105  '
        src={props?.item?.images[1]} 
         alt="product1"  />

        </div>
       </Link>
        <span className='flex items-center absolute top-[10px] left-[10px] z-50 bg-[#ff5252] text-white rounded-lg !p-1 !text-[12px] '>{props?.item.discount}</span>
     
      <div className="actions !py-4 !absolute top-[-200px] right-[5px] !z-50 flex flex-col items-center 
          gap-2 w-[50px] transition-all duration-800 transform   group-hover:top-[15px]
             group-hover:opacity-100  opacity-0 pointer-events-none group-hover:pointer-events-auto    ">
           <Button className=' group !w-[35px] !h-[35px] !min-w-[35px] !bg-white text-black hover:!bg-[#ff5252] hover:text-white !rounded-full'>
              <MdZoomOutMap onClick={()=>productContext. handleOpenProDetail(true , props?.item)} className='text-[18px] !text-black hover:!text-white group-hover:text-white ' />
            </Button>
           <Button className='  !w-[35px] !h-[35px] !min-w-[35px] !bg-white text-black hover:!bg-[#ff5252] hover:text-white !rounded-full  group '>
              <FaRegHeart className=' text-[18px] !text-black hover:!text-white  group-hover:text-white' />
            </Button>
            <Button  className=' group !w-[35px] !h-[35px] !min-w-[35px] !bg-white text-black hover:!bg-[#ff5252] hover:text-white !rounded-full'>
              <IoGitCompareOutline className='text-[18px] !text-black hover:!text-white group-hover:text-white ' />
            </Button>
            
          </div>
      </div>
      <div className="info !p-3 !py-4 bg-[rgba(247,247,247)] ">
        <h6 className='!capitalize text-[13px] text-gray-500 font-[600] '><Link  to={`productDetail/${props?.item?._id}`} className='link transition-all' >{props?.item.brand}</Link></h6>
        <h3 className=' title  !mt-1 text-[15px] font-[600] !mb-1 text-[rgba(0,0,0,0.73)] ' ><Link  to={`productDetail/${props?.item?._id}`} className='link transition-all' >{props?.item.name?.substr(0,20) +'...'} </Link></h3>
        <Rating name="size-small" readOnly defaultValue={props?.item.rating} size="medium" />
        <div className="flex items-center gap-4 ">
          <span className="oldPrice line-through text-gray-500 font-[500] text-[15px] ">{props?.item.oldPrice}</span>
          <span className="Price text-[#ff5252] font-[600]  text-[15px] ">{props?.item.price}</span>

         
        </div>
      </div>
    </div>
  )
}

export default ProductItems