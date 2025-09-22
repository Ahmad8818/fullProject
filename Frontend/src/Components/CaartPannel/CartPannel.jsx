import React, { useContext } from 'react'
import { Link } from 'react-router-dom';
import { MdOutlineDeleteOutline } from "react-icons/md";
import { MdDelete } from "react-icons/md"
import { Button } from '@mui/material';
import QuantityBox from '../QuantityBox';
import { myContext } from '../../App.jsx'

const CartPannel = () => {
const context = useContext(myContext)
   
  return (
    
    <>
 <div className="scroll !mt-2 w-full h-[330px]  max-h-[350px] overflow-y-scroll  overflow-x-hidden ">
            
 <div className="cartItem flex items-center   w-full gap-4 !ms-4 !pb-3 !pt-3 border-b border-[rgba(0,0,0,0.1)] ">
   <div className="img w-[25%] h-[100px] overflow-hidden rounded-md  ">
    <Link to='/product/4455'><img src="https://serviceapi.spicezgold.com/download/1742463096955_hbhb1.jpg" alt="cartpannelimg" /></Link> 
    </div>
      <div className="info w-[60%] !pr-5 relative ">
        <Link to='/product/4455'>
        <h4 className='text-[14px] font-[600]  cursor-pointer   '>
         Men Pure Cotton Striped Casual Shirt
         </h4> 
         </Link>
         <p className='flex items-center gap-5 !mt-2 !mb-2 '>
           <span className='w-[30%]  '>   <span className='!w-[full] !h-full '><QuantityBox/>  </span></span>
           <span className=' text-[#ff5252] font-bold '>Price : $500</span>
         </p>
       </div>
       <div className="remove w-[15%] ">
         < MdDelete className='  cursor-pointer text-[20px]  text-[#e70707]' />
         
       </div>

  </div>
  <div className="cartItem flex items-center   w-full gap-4 !ms-4 !pb-3 !pt-3 border-b border-[rgba(0,0,0,0.1)] ">
   <div className="img w-[25%] h-[100px] overflow-hidden rounded-md  ">
    <Link to='/product/4455'><img src="https://serviceapi.spicezgold.com/download/1742463096955_hbhb1.jpg" alt="cartpannelimg" /></Link> 
    </div>
      <div className="info w-[60%] !pr-5 relative ">
        <Link to='/product/4455'>
        <h4 className='text-[14px] font-[600]  cursor-pointer   '>
         Men Pure Cotton Striped Casual Shirt
         </h4> 
         </Link>
         <p className='flex items-center gap-5 !mt-2 !mb-2 '>
           <span className='w-[30%]  '>   <span className='!w-[full] !h-full '><QuantityBox/>  </span></span>
           <span className=' text-[#ff5252] font-bold '>Price : $500</span>
         </p>
       </div>
       <div className="remove w-[15%] ">
         < MdDelete className='  cursor-pointer text-[20px]  text-[#e70707]' />
         
       </div>

  </div>
  <div className="cartItem flex items-center   w-full gap-4 !ms-4 !pb-3 !pt-3 border-b border-[rgba(0,0,0,0.1)] ">
   <div className="img w-[25%] h-[100px] overflow-hidden rounded-md  ">
    <Link to='/product/4455'><img src="https://serviceapi.spicezgold.com/download/1742463096955_hbhb1.jpg" alt="cartpannelimg" /></Link> 
    </div>
      <div className="info w-[60%] !pr-5 relative ">
        <Link to='/product/4455'>
        <h4 className='text-[14px] font-[600]  cursor-pointer   '>
         Men Pure Cotton Striped Casual Shirt
         </h4> 
         </Link>
         <p className='flex items-center gap-5 !mt-2 !mb-2 '>
           <span className='w-[30%]  '>   <span className='!w-[full] !h-full '><QuantityBox/>  </span></span>
           <span className=' text-[#ff5252] font-bold '>Price : $500</span>
         </p>
       </div>
       <div className="remove w-[15%] ">
         < MdDelete className='  cursor-pointer text-[20px]  text-[#e70707]' />
         
       </div>

  </div>
  <div className="cartItem flex items-center   w-full gap-4 !ms-4 !pb-3 !pt-3 border-b border-[rgba(0,0,0,0.1)] ">
   <div className="img w-[25%] h-[100px] overflow-hidden rounded-md  ">
    <Link to='/product/4455'><img src="https://serviceapi.spicezgold.com/download/1742463096955_hbhb1.jpg" alt="cartpannelimg" /></Link> 
    </div>
      <div className="info w-[60%] !pr-5 relative ">
        <Link to='/product/4455'>
        <h4 className='text-[14px] font-[600]  cursor-pointer   '>
         Men Pure Cotton Striped Casual Shirt
         </h4> 
         </Link>
         <p className='flex items-center gap-5 !mt-2 !mb-2 '>
           <span className='w-[30%]  '>   <span className='!w-[full] !h-full '><QuantityBox/>  </span></span>
           <span className=' text-[#ff5252] font-bold '>Price : $500</span>
         </p>
       </div>
       <div className="remove w-[15%] ">
         < MdDelete className='  cursor-pointer text-[20px]  text-[#e70707]' />
         
       </div>

  </div>
  <div className="cartItem flex items-center   w-full gap-4 !ms-4 !pb-3 !pt-3 border-b border-[rgba(0,0,0,0.1)] ">
   <div className="img w-[25%] h-[100px] overflow-hidden rounded-md  ">
    <Link to='/product/4455'><img src="https://serviceapi.spicezgold.com/download/1742463096955_hbhb1.jpg" alt="cartpannelimg" /></Link> 
    </div>
      <div className="info w-[60%] !pr-5 relative ">
        <Link to='/product/4455'>
        <h4 className='text-[14px] font-[600]  cursor-pointer   '>
         Men Pure Cotton Striped Casual Shirt
         </h4> 
         </Link>
         <p className='flex items-center gap-5 !mt-2 !mb-2 '>
           <span className='w-[30%]  '>   <span className='!w-[full] !h-full '><QuantityBox/>  </span></span>
           <span className=' text-[#ff5252] font-bold '>Price : $500</span>
         </p>
       </div>
       <div className="remove w-[15%] ">
         < MdDelete className='  cursor-pointer text-[20px]  text-[#e70707]' />
         
       </div>

  </div>
  <div className="cartItem flex items-center   w-full gap-4 !ms-4 !pb-3 !pt-3 border-b border-[rgba(0,0,0,0.1)] ">
   <div className="img w-[25%] h-[100px] overflow-hidden rounded-md  ">
    <Link to='/product/4455'><img src="https://serviceapi.spicezgold.com/download/1742463096955_hbhb1.jpg" alt="cartpannelimg" /></Link> 
    </div>
      <div className="info w-[60%] !pr-5 relative ">
        <Link to='/product/4455'>
        <h4 className='text-[14px] font-[600]  cursor-pointer   '>
         Men Pure Cotton Striped Casual Shirt
         </h4> 
         </Link>
         <p className='flex items-center gap-5 !mt-2 !mb-2 '>
           <span className='w-[30%]  '>   <span className='!w-[full] !h-full '><QuantityBox/>  </span></span>
           <span className=' text-[#ff5252] font-bold '>Price : $500</span>
         </p>
       </div>
       <div className="remove w-[15%] ">
         < MdDelete className='  cursor-pointer text-[20px]  text-[#e70707]' />
         
       </div>

  </div>
 

 
</div> 

 <div className="totalPrice">
   
<div className="item flex items-center justify-between !mt-6 !px-4 text-[17px] font-[600] ">
        <span><span className='text-[#ff5252]'> (5) </span>Item  </span>
        <span className='text-[#ff5252]'>$5000</span>
    </div>
    <div className="item flex items-center justify-between !mt-4 !px-4 text-[17px] font-[600] ">
        <span>Shipping Charge </span>
        <span className='text-[#ff5252]'>$10</span>
    </div>
    <div className="item flex items-center justify-between !mt-4 !px-4 text-[17px] border-t border-[rgba(0,0,0,0.3)]  font-[600] ">
        <span>Total</span>
        <span className='text-[#ff5252]'>$5010</span>
    </div>
</div>
   
        <div className=" flex items-center justify-between gap-5 w-full !p-3 !mt-5">
       <Link to='/cart' className='w-[50%]'><Button className='btn-org btn-lg w-full  ' >View Cart </Button></Link> 
       <Link to='/checkOut' className='w-[50%]'><Button className='btn-org2 btn-lg w-full   ' onClick={()=>{context.setOpenCartPannel(false) }} >Check Out </Button></Link> 

         
         </div>
        
    
    
    </>
  )
}

export default CartPannel