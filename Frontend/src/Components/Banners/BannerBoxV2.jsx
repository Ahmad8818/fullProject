import React from 'react'
import { Link } from 'react-router-dom'
// import './Banner.css'
const BannerBoxV2 = ({data}) => {
  

  return (
    <>
    <div className="bannerBoxV2 w-full overflow-hidden rounded-md group
     relative" >
       <img src={data?.images[0]} alt="title" 
  className=' h-[211px] w-full transition-all duration-150 group-hover:scale-105' />
  <div className= {` info !p-5 absolute top-0 text-[#000000d5] ${data?.alignInfo[0] === "left" ? 'left-0' :'right-0 !pl-5'} w-[50%]
  h-[100%] z-50 ` } >
<h2 className='text-[20px] font-[600]  '> {data?.bannerTitle ||"Buy Men's Footwear with low price" }</h2>
<span className='text-[20px] font-[600] text-[#ff5252] w-full  '> {data?.price ||"₹1500"}</span>
<div className="w-full">
<Link to= "/"  className=' text-[16px] font-[600] link ' >Shop Now</Link>
  </div>
     </div>
    </div>


    
    </>
  )
}

export default BannerBoxV2