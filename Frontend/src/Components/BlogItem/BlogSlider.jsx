import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation  } from 'swiper/modules';
import BlogItem from './BlogItem';
import './Blog.css'
import { useEffect } from 'react';
import { getData } from '../../utils/api';
import { useState } from 'react';
const BlogSlider = (props) => {
    const [getBlog, setBlog]= useState([])
useEffect(()=>{
    getData(`/api/blog/`).then((res)=>{
setBlog(res?.data)
    })
},[])

  return (
    <>
    <div className="blogSlider !border-none ">
        <h2 className='  text-[22px] font-[600]  !mb-4 text-[#000000d0] ' >From the Blog</h2> 
       
<Swiper
            slidesPerView={props.items}
            spaceBetween={30}
            
            modules={[Navigation]}
            navigation={true}
            
          
            className="blogSlider !border-none"
          >
{
getBlog !==0 && getBlog.map((item,ind)=>{
    return(
<SwiperSlide key={ind}>
    <BlogItem  data={item}/> 
</SwiperSlide>
    )

})
    }


</Swiper>
        </div>
    
    </>
  )
}

export default BlogSlider