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
    <div className="bannerBoxV2 w-[40%]   overflow-hidden rounded-md group
     relative" >
       <img src={getBanners?.images[0]} alt="title" 
  className=' h-[211px] w-full transition-all duration-150 group-hover:scale-105' />
  <div className= {` info !p-5 absolute top-0 text-[#000000d5] ${getBanners?.alignInfo[0] === "left" ? 'left-0' :'right-0 !pl-5'} w-[50%]
  h-[100%] z-50 ` } >
<h2 className='text-[20px] font-[600]  '> {getBanners?.bannerTitle ||"Buy Men's Footwear with low price" }</h2>
<span className='text-[20px] font-[600] text-[#ff5252] w-full  '>{  getBanners?.price ||"₹1500"}</span>
<div className="w-full">
{/* <Link to= "/"  className=' text-[16px] font-[600] link ' >Shop Now</Link> */}
  </div>
     </div>
    </div>
    </>
    
   
  )
}

export default BannerShow