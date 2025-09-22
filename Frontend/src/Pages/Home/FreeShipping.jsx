import React from 'react'
import { TbTruckDelivery } from "react-icons/tb";
const FreeShipping = () => {

   
  return (
    <div className='container flex items-center justify-center !py-0 !pt-5  !mt-10'>
<div className="freeShipping !w-[80%] m-auto flex items-center justify-evenly !py-3 border-2 border-[#ff0000cc] rounded-md !mb-8 ">
<div className="col1 flex items-center gap-4 rounded-md ">
<TbTruckDelivery className='!text-[50px]  text-[#000000e8]' />
<span className='!text-[22px] !font-[600]  text-[#000000e1] uppercase'>Free Shipping</span>
</div>
<div className="col2 font-[500]">
    <p> Free Delivery Now On Your First Order and over $200</p>
</div>
<div className="col3 text-gray-800 !text-[30px] font-bold  ">
    - Only $200*
</div>
</div>
    </div>
  )
}

export default FreeShipping