import React from 'react'
import { TbTruckDelivery } from "react-icons/tb";
const FreeShipping = () => {

   
//   return (
//     <div className='container flex items-center justify-center !py-0 !pt-5  !mt-10'>
// <div className="freeShipping !w-[80%] m-auto flex items-center justify-evenly !py-3 border-2 border-[#ff0000cc] rounded-md !mb-8 ">
// <div className="col1 flex items-center gap-4 rounded-md ">
// <TbTruckDelivery className='!text-[50px]  text-[#000000e8]' />
// <span className='!text-[22px] !font-[600]  text-[#000000e1] uppercase'>Free Shipping</span>
// </div>
// <div className="col2 font-[500]">
//     <p> Free Delivery Now On Your First Order and over $200</p>
// </div>
// <div className="col3 text-gray-800 !text-[30px] font-bold  ">
//     - Only $200*
// </div>
// </div>
//     </div>
//   )

return (
  <div className="container flex items-center justify-center !py-4 sm:!py-6 md:!py-8 !mt-5 sm:!mt-8 md:!mt-10">
    <div
      className="freeShipping w-[95%] sm:w-[90%] md:w-[85%] lg:w-[80%] xl:w-[75%]
      mx-auto flex flex-col sm:flex-row items-center justify-between
      gap-4 sm:gap-6 md:gap-8
      !py-4 sm:!py-5 md:!py-6 !px-4 sm:!px-6 md:!px-8
      border-2 border-[#ff0000cc] rounded-md !mb-6 sm:!mb-8
      text-center sm:text-left bg-white shadow-sm hover:shadow-md transition-all duration-300"
    >
      {/* ✅ Column 1 — Icon + Title */}
      <div className="col1 flex items-center justify-center sm:justify-start gap-3 sm:gap-4 md:gap-5">
        <TbTruckDelivery className="text-[35px] sm:text-[45px] md:text-[55px] lg:text-[60px] text-[#000000e8]" />
        <span className="text-[16px] sm:text-[18px] md:text-[20px] lg:text-[22px] xl:text-[24px] font-semibold text-[#000000e1] uppercase">
          Free Shipping
        </span>
      </div>

      {/* ✅ Column 2 — Description */}
      <div className="col2 text-[13px] sm:text-[15px] md:text-[16px] lg:text-[18px] xl:text-[20px] font-medium text-gray-700 max-w-[95%] sm:max-w-none">
        <p>Free Delivery Now On Your First Order and Over $200</p>
      </div>

      {/* ✅ Column 3 — Highlight Text */}
      <div className="col3 text-gray-800 text-[16px] sm:text-[20px] md:text-[24px] lg:text-[28px] xl:text-[32px] font-bold">
        - Only $200*
      </div>
    </div>
  </div>
);


}

export default FreeShipping