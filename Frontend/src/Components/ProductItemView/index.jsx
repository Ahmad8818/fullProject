import React, { useContext } from 'react'
import './ProductView.css'
import { Link } from 'react-router-dom'
import Rating from '@mui/material/Rating';
import { FaRegHeart } from "react-icons/fa";
import { IoGitCompareOutline } from "react-icons/io5";
import { MdZoomOutMap } from "react-icons/md";
import { IoCartOutline } from "react-icons/io5";
import Button from '@mui/material/Button';
import { myContext } from '../../App';

// produvt view.jsx is ka name ye ha orignal
const ProductItemView = (props) => {
    const context = useContext(myContext);
  
  return (
    <div className='productItems w-full  relative rounded-md shadow-lg bg-[rgba(247,247,247)] hover:shadow-gray-300 
    overflow-hidden !m-4 border-1 border-[rgba(0,0,0,0.1)] flex items-center   flex-col lg:flex-row '>
      <div className="imgWrapper group w-full lg:w-[25%]  relative !overflow-hidden  ">
        <Link to={`/productDetail/${props?.item?._id}`}>
        <div className="img  h-[290px] lg:!h-[290px]  w-full lg:w-[250px] !overflow-hidden !ms-2 !rounded-md relative   " >
        <img className='!rounded-md   ' 
         src={props?.item?.images[0]} alt="product1"  />
        <img className='!rounded-md  !overflow-hidden !absolute top-0 left-0 
         opacity-0 group-hover:opacity-100 transition-all duration-800  group-hover:scale-105    '
          src={props?.item?.images[1]} alt="product2"  />

        </div>
       </Link>
        <span className='flex items-center absolute top-[10px] left-[10px] z-50 bg-[#ff5252] text-white rounded-lg !p-1 !text-[12px] '>{props?.item.discount}</span>
     
      <div className="actions !py-4 !absolute top-[-200px] right-[5px] !z-50 flex flex-col items-center 
          gap-2 w-[50px] transition-all duration-800 transform   group-hover:top-[15px]
             group-hover:opacity-100  opacity-0 pointer-events-none group-hover:pointer-events-auto    ">
           <Button className=' group !w-[35px] !h-[35px] !min-w-[35px] !bg-white text-black hover:!bg-[#ff5252] hover:text-white !rounded-full'>
              <MdZoomOutMap onClick={()=>context. setOpenProductDetailModal(true)} className='text-[18px] !text-black hover:!text-white group-hover:text-white ' />
            </Button>
           <Button className='  !w-[35px] !h-[35px] !min-w-[35px] !bg-white text-black hover:!bg-[#ff5252] hover:text-white !rounded-full  group '>
              <FaRegHeart className=' text-[18px] !text-black hover:!text-white  group-hover:text-white' />
            </Button>
            <Button  className=' group !w-[35px] !h-[35px] !min-w-[35px] !bg-white text-black hover:!bg-[#ff5252] hover:text-white !rounded-full'>
              <IoGitCompareOutline className='text-[18px] !text-black hover:!text-white group-hover:text-white ' />
            </Button>
            
          </div>
      </div>
      <div className=" w-full lg:w-[75%] info !p-3 !py-4 !px-3 lg:!px-6 bg-[rgba(247,247,247)]  ">
        <h6 className='!capitalize text-[13px] text-gray-500 font-[600] '><Link to={`productDetail/${props?.item?._id}`} className='link transition-all' >{props?.item.brand || "No Brand"}</Link></h6>
        <h3 className=' title  !mt-4 text-[20px] font-[500] !mb-3 text-[rgba(0,0,0,0.85)] ' ><Link to={`productDetail/${props?.item?._id}`} className='link transition-all' >{props?.item.name?.substr(0,20) +'...'} </Link></h3>
        <p className=' !mb-5 text-[14px]  '>
        {
          props?.item?.description?.substr(0,200)
        }
        </p>
        <Rating name="size-small" readOnly defaultValue={props?.item.rating} size="small" />
        <div className="flex items-center gap-4 !mt-0 ">
          <span className="oldPrice line-through text-gray-500 font-[500] text-[15px] ">{props?.item.oldPrice}</span>
          <span className="Price text-[#ff5252] font-[600]  text-[18px] ">{props?.item.price}</span>

         
        </div>
        <div className="btn !mt-1 !mb-4">
            <Button  className='btn-org2 flex gap-2'> <IoCartOutline className='text-[24px]  ' />Add to Cart</Button>
        </div>
      </div>
    </div>
  )
}

export default ProductItemView