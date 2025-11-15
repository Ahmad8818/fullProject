import React from 'react'
import { Link } from 'react-router-dom'
// import './Banner.css'
const BannerBoxV2 = ({data}) => {
  

//   return (
//     <>
//     <div className="bannerBoxV2 w-full overflow-hidden rounded-md group
//      relative" >
//        <img src={data?.images[0]} alt="title" 
//   className=' h-[211px] w-full transition-all duration-150 group-hover:scale-105' />
//   <div className= {` info !p-5 absolute top-0 text-[#000000d5] ${data?.alignInfo[0] === "left" ? 'left-0' :'right-0 !pl-5'} w-[50%]
//   h-[100%] z-50 ` } >
// <h2 className='text-[20px] font-[600]  '> {data?.bannerTitle ||"Buy Men's Footwear with low price" }</h2>
// <span className='text-[20px] font-[600] text-[#ff5252] w-full  '> {data?.price ||"₹1500"}</span>
// <div className="w-full">
// <Link to= "/"  className=' text-[16px] font-[600] link ' >Shop Now</Link>
//   </div>
//      </div>
//     </div>


    
//     </>
//   )

 return (
  
  <div className="bannerBoxV2 w-full overflow-hidden rounded-md group relative">
    {/* ✅ Banner Image */}
    <img
      src={data?.images[0]}
      alt={data?.bannerTitle || "Banner"}
      className="w-full h-[150px] sm:h-[180px] md:h-[200px] lg:h-[210px] 
                 object-cover transition-transform duration-300 group-hover:scale-105"
    />

    {/* ✅ Banner Info Box */}
    <div
      className={`info !p-3 sm:!p-5 absolute top-0 ${
        data?.alignInfo[0] === "left"
          ? "left-0 text-left"
          : "right-0 text-right"
      } text-[#000000d5]
      w-[50%] sm:w-[50%] md:w-[50%] h-full flex flex-col justify-center z-50`}
    >
      {/* ✅ Title */}
      <h2 className="text-[10px] sm:text-[16px] md:text-[18px] lg:text-[20px] font-semibold leading-snug">
        {data?.bannerTitle || "Buy Men's Footwear with Low Price"}
      </h2>

      {/* ✅ Price */}
      <span className="text-[16px] sm:text-[18px] md:text-[20px] lg:text-[22px] font-semibold text-[#ff5252] mt-1">
        {data?.price || "₹1500"}
      </span>

      {/* ✅ Shop Now Button */}
      <div className="!mt-1">
        <Link
          to="/"
          className="inline-block bg-[#ff5252] text-white lg:font-semibold text-[10px] sm:text-[12px] md:text-[14px]
                     !px-5 !py-1 rounded-md !mt-2 hover:bg-black transition-all duration-300"
        >
          Shop Now
        </Link>
      </div>
    </div>
  </div>
);




 
}

export default BannerBoxV2