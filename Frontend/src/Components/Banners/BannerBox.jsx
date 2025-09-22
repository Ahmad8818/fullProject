import React from 'react'
import { Link } from 'react-router-dom'
import './Banner.css'
const BannerBox = (props) => {
  return (
   <div className=" bannerBox overflow-hidden rounded-lg group  ">
    <Link className='' to='/' >
        <img src={props.img} alt="banner"  className=' transition-all group-hover:scale-105  group-hover:rotate-1 ' />
        
    </Link>
    </div>
  )
}

export default BannerBox