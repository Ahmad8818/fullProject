import React, { useContext, useState } from 'react'
import { myContext } from '../../App';
import Rating from '@mui/material/Rating';
import { Button } from '@mui/material';

const ViewCart = () => {
const context = useContext(myContext)
const [productActionInd1, setProductActionInd1] = useState(null)
const size = ["S","M","L","XL","XxL"]

  return (
<div className=" !mt-5 gap-x-5   flex  items-center justify-center !p-4 font-sans">
  <div className=" shadow-lg  rounded-xl flex   flex-col lg:flex-row w-[60%]  overflow-hidden">
    {/* Right Section: Your Order */}
          <div className="flex-1  !p-6 lg:!p-10 bg-gray-50"> 
            <h2 className="text-2xl font-semibold text-gray-800 !mb-6">Your Order (<span className='text-[#ff5252]'>{context?.cartData.length}</span>)</h2> 

            {/* Product Details */}
            <div className="flex flex-col gap-5 h-[250px]  overflow-y-scroll  justify-between border-b border-gray-200 !pb-4 !mb-4 !pe-10 "> 
              {/* {context?.cartData?.length !==0 &&
                context?.cartData.map((item, ind)=>{
                  return(
                     <div key={ind} className="flex items-center justify-between ">
                <img
                  src={item?.images?.[0]} // Placeholder image URL
                  alt="Product"
                  className="w-30 h-35 rounded-lg !mr-4 " 
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://placehold.co/80x80/E0F2F7/2C5282?text=Image+Error";
                  }}
                />
                <div >
                  <p className="font-medium text-gray-800 ">Men Pure Cotton Stri...</p>
                  <p className="text-sm text-gray-500 !mt-3">Qty: 1 </p>
                  <p className="text-sm text-gray-500 !mt-3">Size: S </p>

                </div>
                <p className="font-medium text-gray-800">$17000</p>
                
              </div>
                  )

                })
              } */}
             {Array.isArray(context?.cartData) && context.cartData.length > 0 ? (
  context.cartData.map((item, ind) => (
    <div key={ind} className="flex items-center gap-5 justify-between mb-3">
      <img
        src={item?.images?.[0] || "https://placehold.co/80x80/E0F2F7/2C5282?text=No+Image"}
        alt={item?.productTitle || "Product"}
        className="w-30 h-35 rounded-lg mr-4 object-cover"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = "https://placehold.co/80x80/E0F2F7/2C5282?text=Image+Error";
        }}
      />


      <div className="flex-1">
        <p className="font-medium text-gray-800">
          {item?.productTitle || "Unnamed Product"}
        </p>
         <div className="flex items-center !w-[10px]  actions "> 
            {
             size?.map((item,ind)=>{
              return(
                <>
                <Button
             className={`${productActionInd1 === ind ? '!bg-[#ff5252] !text-white !text-[1px]   ': '' }  `}
             onClick={()=>setProductActionInd1(ind)} >
                {item}
            </Button>
                </>
                 
              )
             }) 
            }
            
          </div>
        <Rating name="size-small" readOnly defaultValue={item?.rating} size="small" />
        
        <p className="text-sm text-gray-500 mt-1">Qty: {item?.quantity || 1}</p>
        <p className="text-sm text-gray-500 mt-1">Price: ${item?.price || 0}</p>
      </div>

      <p className="font-medium text-gray-800">
        ${(item?.subTotal || item?.price || 0).toLocaleString()}
      </p>
    </div>
  ))
) : (
  <p className="text-gray-500 text-sm text-center">Your cart is empty.</p>
)}

               
             
            </div>
              
          </div>
  </div>
  <div className='shadow-lg  rounded-xl overflow-hidden w-[30%] h-[50] flex items-center flex-col justify-center !p-6 lg:!p-10 bg-gray-50'>
<div className="totalPayment flex items-end justify-end ">
              <span className="font-semibold text-gray-800 text-[20px]  "> Total : 
                <span> 
                  {
            ( Array.isArray(context?.cartData) && context?.cartData?.length !==0 ?
              context.cartData?.map(item=> parseInt(item.price) * item.quantity).reduce
            ((total, value)=> total + value, 0) : 0 )?.toLocaleString('en-Us',{style:'currency', currency: 'PKR'})
           
          }
          </span> </span>

              </div>
            {/* Payment Buttons */}
            <div className="!space-y-4 !mt-8"> 
              <button className="w-[24vw] bg-red-500 hover:bg-red-600 text-white font-bold !py-3 !px-4 rounded-lg shadow-md transition duration-300 ease-in-out flex items-center justify-center transform hover:scale-105">
               
                CHECKOUT
              </button>

              <button className="w-[24vw] bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-bold !py-3 !px-4 rounded-lg
               shadow-md transition duration-300 ease-in-out flex items-center justify-center transform hover:scale-102">
                
                PAY WITH PAYPAL
              </button>
            </div>
  </div>
</div>

  )
}

export default ViewCart