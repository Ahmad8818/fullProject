import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import { MdOutlineDeleteOutline } from "react-icons/md";
import { MdDelete } from "react-icons/md"
import { Button } from '@mui/material';
import QuantityBox from '../QuantityBox';
import { myContext } from '../../App.jsx'
import { deleteData } from '../../utils/api.js';

const CartPannel = (props) => {
const context = useContext(myContext)
//todo:test
const removeItem = async (id) => {
  try {
    const res = await deleteData(`/api/cart/delete/${id}`);
    context?.alertBox("success", res?.message || "Item removed from cart");
    context?.getCartItems();
  } catch (error) {
    console.error("Error removing item from cart:", error);
    context?.alertBox("error", "Failed to remove item from cart");
  }
};

// const removeItem = (id)=>{
//   deleteData(`/api/cart/delete/${id}`).then((res)=>{
//     // setIsAdded(false)
//     context?.alertBox("success",res?.message)
//     context?.getCartItems();
//           })
// }  
//   return (
    
//     <>
//  <div className="scroll !mt-2 w-full h-[180px] sm:h-[220] lg:h-[330px]  max-h-[350px] overflow-y-scroll  overflow-x-hidden ">
//     {
//       props?.data?.map((item, ind)=>{
// return(
//   <div key={ind} className="cartItem flex items-center   w-full gap-4 !ms-4 !pb-3 !pt-3 border-b border-[rgba(0,0,0,0.1)] ">
//    <div className="img w-[25%] h-[100px] overflow-hidden rounded-md  ">
//     <Link to={`/product/${item?._id}`}><img src={item?.images} alt="cartpannel img" /></Link> 
//     </div>
//       <div className="info w-[60%] !pr-5 relative ">
//         <Link to={`/product/${item?._id}`}>
//         <h4 className='text-[14px] font-[600]  cursor-pointer   '>
//          {item?.productTitle?.substr(0,50) }
//          </h4> 
//          </Link>
//          <p className='flex items-center gap-5 !mt-2 !mb-2 '>
//            {/* <span className='w-[30%]  '>   <span className='!w-[full] !h-full '><QuantityBox/>  </span></span> */}
//            <span className='w-[30%]  '>QTY :    <span className='!w-[full] !h-full '>{item?.quantity}  </span></span>

//            <span className=' text-[#ff5252] font-bold '>Price : {item?.price}</span>
//          </p>
//        </div>
//        <div className="remove w-[15%] ">
//          < MdDelete 
//          onClick={()=>{removeItem(item?._id)}}
//          className='  cursor-pointer text-[20px]  text-[#e70707]' />
         
//        </div>

//   </div>
// )
//       })
//     }
// </div> 

// <div  className="totalPrice">
  
// <div className="item flex items-center justify-between !mt-6 !px-4 text-[17px] font-[600] ">
//         <span><span className='text-[#ff5252]'> {props?.data?.length} </span>Item  </span>
//         <span className='text-[#ff5252]'>
//           {
//             (context?.cartData?.length !==0 ?
//               context?.cartData?.map(item=> parseInt(item.price) * item.quantity).reduce
//             ((total, value)=> total + value, 0) : 0 )?.toLocaleString('en-Us',{style:'currency', currency: 'PKR'})
           
//           }
//         </span>
//     </div>
//     {/* <div className="item flex items-center justify-between !mt-4 !px-4 text-[17px] font-[600] ">
//         <span>Shipping Charge </span>
//         <span className='text-[#ff5252]'>$10</span>
//     </div> */}
//     <div className="item flex items-center justify-between !mt-4 !px-4 text-[17px] border-t border-[rgba(0,0,0,0.3)]  font-[600] ">
//         <span>Total</span>
//         <span className='text-[#ff5252]'>{
//             (context?.cartData?.length !==0 ?
//               context.cartData?.map(item=> parseInt(item.price) * item.quantity).reduce
//             ((total, value)=> total + value, 0) : 0 )?.toLocaleString('en-Us',{style:'currency', currency: 'PKR'})
           
//           }
//         </span>
//     </div>
    
// </div>
 
   
//         <div className=" flex items-center justify-between gap-5 w-full !p-3 !mt-5">
//        <Link to='/cart' className='w-[50%]'><Button className='btn-org btn-lg w-full  ' onClick={()=>{context.setOpenCartPannel(false) }} >View Cart </Button></Link> 
//        <Link to='/checkOut' className='w-[50%]'><Button className='btn-org2 btn-lg w-full   ' onClick={()=>{context.setOpenCartPannel(false) }} >Check Out </Button></Link> 
//          </div>
        
    
    
//     </>
//   )

return (
  <>
    {/* Scroll Section */}
    <div className="scroll !mt-2 w-full h-[170px] sm:h-[220px] lg:h-[330px] max-h-[350px] overflow-y-scroll overflow-x-hidden">
      {Array.isArray(props?.data) &&
      props?.data.map((item, ind) => (
        <div
          key={ind}
          className="cartItem flex items-center w-full gap-3 sm:gap-4 !ms-2 sm:!ms-4 !py-3 border-b border-[rgba(0,0,0,0.1)]"
        >
          {/* Image */}
          <div className="img w-[28%] sm:w-[25%] h-[80px] sm:h-[100px] lg:h-[110px] overflow-hidden rounded-md">
            <Link to={`/product/${item?._id}`}>
              <img
                src={item?.images}
                alt="cartpannel img"
                className="object-cover w-full h-full"
              />
            </Link>
          </div>

          {/* Info */}
          <div className="info w-[60%] !pr-2 sm:!pr-5 relative">
            <Link to={`/product/${item?._id}`}>
              <h4 className="text-[12px] sm:text-[14px] lg:text-[15px] font-[600] cursor-pointer leading-tight">
                {item?.productTitle?.substr(0, 50)}
              </h4>
            </Link>

            <p className="flex items-center gap-2 sm:gap-4 !mt-1 sm:!mt-2 !mb-1 sm:!mb-2 text-[12px] sm:text-[14px]">
              <span className="w-[40%] sm:w-[30%]">
                QTY: <span>{item?.quantity}</span>
              </span>
              <span className="text-[#ff5252] font-bold">
                Price: {item?.price}
              </span>
            </p>
          </div>

          {/* Remove Button */}
          <div className="remove w-[12%] sm:w-[15%] flex  ">
            <MdDelete
              onClick={() => removeItem(item?._id)}
              className="cursor-pointer text-[18px] sm:text-[20px] lg:text-[22px] text-[#e70707]"
            />
          </div>
        </div>
      ))}
    </div>

    {/* Total Price Section */}
    <div className="totalPrice">
      <div className="item flex items-center justify-between !mt-4 sm:!mt-6 !px-3 sm:!px-4 text-[14px] sm:text-[16px] lg:text-[17px] font-[600]">
        <span>
          <span className="text-[#ff5252]">{props?.data?.length}</span> Item
        </span>
        <span className="text-[#ff5252]">
          {(context?.cartData?.length !== 0
            ? context?.cartData
                ?.map((item) => parseInt(item.price) * item.quantity)
                .reduce((total, value) => total + value, 0)
            : 0
          )?.toLocaleString("en-Us", {
            style: "currency",
            currency: "PKR",
          })}
        </span>
      </div>

      <div className="item flex items-center justify-between !mt-4 !px-3 sm:!px-4 text-[14px] sm:text-[16px] lg:text-[17px] border-t border-[rgba(0,0,0,0.3)] font-[600]">
        <span>Total</span>
        <span className="text-[#ff5252]">
          {(context?.cartData?.length !== 0
            ? context?.cartData
                ?.map((item) => parseInt(item.price) * item.quantity)
                .reduce((total, value) => total + value, 0)
            : 0
          )?.toLocaleString("en-Us", {
            style: "currency",
            currency: "PKR",
          })}
        </span>
      </div>
    </div>

    {/* Buttons */}
    <div className="flex flex-col lg:flex-row items-center justify-between gap-2 sm:gap-5 w-full !p-1  !mt-0 lg:!mt-5">
      <Link to="/cart" className="w-full">
        <Button
          className="
          
          btn-org btn-sm w-full text-[13px] sm:text-[15px]"
          onClick={() => context.setOpenCartPannel(false)}
        >
          View Cart
        </Button>
      </Link>
      <Link to="/checkOut" className="w-full">
        <Button
          className="
          
          btn-org2  btn-sm w-full text-[13px] sm:text-[15px]"
          onClick={() => context.setOpenCartPannel(false)}
        >
          Check Out
        </Button>
      </Link>
    </div>
  </>
);




}

export default CartPannel