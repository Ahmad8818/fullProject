import React from 'react'
import { useState } from 'react'
import { getData } from '../../utils/api'
import { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom';

const BannerShow = () => {
  const {id} = useParams();

    const [getBanners , setBanners] = useState()

    const getBanner = async () => {
       const res = await  getData(`/api/bannerV1/${id}`).then((res)=>{
        console.log(res)
            setBanners(res?.data)
        })
    }
    useEffect(()=>{
        getBanner()
    },[id])
    console.log("alignInfo33", getBanners?.alignInfo)
  return (
    <>
    {/* <div className="bannerBoxV2 w-[40%]   overflow-hidden rounded-md group
     relative" >
       <img src={getBanners?.images[0]} alt="title" 
  className=' h-[211px] w-full transition-all duration-150 group-hover:scale-105' />
  <div className= {` info !p-5 absolute top-0 text-[#000000d5] ${getBanners?.alignInfo[0] === "left" ? 'left-0' :'right-0 !pl-5'} w-[50%]
  h-[100%] z-50 ` } >
<h2 className='text-[20px] font-[600]  '> {getBanners?.bannerTitle ||"Buy Men's Footwear with low price" }</h2>
<span className='text-[20px] font-[600] text-[#ff5252] w-full  '>{  getBanners?.price ||"₹1500"}</span>
<div className="w-full">
 
  </div>
     </div>
    </div> */}
    <div
  className="bannerBoxV2 relative overflow-hidden rounded-md group w-full sm:w-[80%] md:w-[60%] lg:w-[40%] mx-auto"
>
  <img
    src={getBanners?.images?.[0]}
    alt="Banner"
    className="w-full h-[180px] sm:h-[220px] md:h-[260px] lg:h-[300px] object-cover transition-transform duration-200 group-hover:scale-105"
  />

  {/* Info Overlay */}
  <div
    className={`info absolute top-0 z-50 h-full flex flex-col justify-center px-3 sm:px-6 text-[#000000d5] ${
      getBanners?.alignInfo?.[0] === "left" ? "left-0 text-left" : "right-0 text-right"
    }`}
    style={{
      width: "50%",
      background:
        "linear-gradient(to right, rgba(255,255,255,0.7) 0%, rgba(255,255,255,0) 100%)",
    }}
  >
    <h2 className="text-base sm:text-lg md:text-xl font-semibold leading-tight mb-1">
      {getBanners?.bannerTitle || "Buy Men's Footwear at Low Price"}
    </h2>

    <span className="text-base sm:text-lg md:text-xl font-semibold text-[#ff5252] mb-2">
      {getBanners?.price || "₹1500"}
    </span>

    <div className="w-full">
      {/* Optional: Shop Now Button */}
      {/* <Link
        to="/"
        className="inline-block text-sm sm:text-base font-semibold text-white bg-blue-600 px-3 py-1 rounded-md hover:bg-blue-700 transition-all duration-200"
      >
        Shop Now
      </Link> */}
    </div>
  </div>
</div>

    </>
    
   
  )
}

export default BannerShow