import React from 'react'
import { Link } from 'react-router-dom'
import './Banner.css'
const BannerBox = ({data}) => {
  return (
 <div className="  bannerBox  overflow-hidden !rounded-lg group   ">
  
    <Link className='' to='/' >
        <img src={data?.images?.[0]} alt="banner"  className=' rounded-md h-[30vh] w-full transition-all group-hover:scale-105  group-hover:rotate-1 ' />
        
    </Link>
    </div>
  )
 

}

export default BannerBox