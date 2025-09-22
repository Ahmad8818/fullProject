import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation  } from 'swiper/modules';
import BlogItem from './BlogItem';
import './Blog.css'
const BlogSlider = (props) => {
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
<SwiperSlide>
    <BlogItem/> 
</SwiperSlide>
<SwiperSlide>
    <BlogItem/> 
</SwiperSlide>
<SwiperSlide>
    <BlogItem/> 
</SwiperSlide>
<SwiperSlide>
    <BlogItem/> 
</SwiperSlide>
<SwiperSlide>
    <BlogItem/> 
</SwiperSlide>
<SwiperSlide>
    <BlogItem/> 
</SwiperSlide>
</Swiper>
        </div>
    
    </>
  )
}

export default BlogSlider