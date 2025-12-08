import React, { useContext } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation ,FreeMode } from 'swiper/modules';
import BlogItem from './BlogItem';
import './Blog.css'
import { useEffect } from 'react';
import { getData } from '../../utils/api';
import { useState } from 'react';
import { myContext } from '../../App';
import BlogSliderSkeleton from '../../Pages/Skeleton/BlogSliderSkeleton';
const BlogSlider = (props) => {
    const context = useContext(myContext)
    const [getBlog, setBlog]= useState([])
    const [isLoading, setIsLoading] = useState(true);  
    
// useEffect(()=>{
//   setIsLoading(true);
//     getData(`/api/blog/`)
//     .then((res)=>{setBlog(res?.data)})
//     .finally(() => setIsLoading(false));  

// },[])

//todo:test
useEffect(() => {
  const fetchBlogs = async () => {
    setIsLoading(true);

    try {
      const res = await getData(`/api/blog/`);
      setBlog(res?.data || []);
    } catch (error) {
      console.error("Error fetching blogs:", error);
      alertBox("error", "Failed to fetch blogs");
    } finally {
      setIsLoading(false);
    }
  };

  fetchBlogs();
}, []);


  return (
    <>
    {isLoading ? (
  <BlogSliderSkeleton items={4} />
) : (
   <div className="blogSlider !border-none ">
        <h2 className='  text-[22px] font-[600]  !mb-4 text-[#000000d0] ' >From the Blog</h2> 
       
<Swiper
            slidesPerView={props.items}
            spaceBetween={30}
             modules={[Navigation,FreeMode ]}
        freeMode={true}
        breakpoints={{
          300:{
            slidesPerView:1,
            spaceBetween:10,
          },
          500:{
            slidesPerView:1,
            spaceBetween:10,
          },
          750:{
            slidesPerView:2,
            spaceBetween:10,
          },
          900:{
            slidesPerView:3,
            spaceBetween:10,
          },
          1100:{
            slidesPerView:4,
            spaceBetween:10,
          },

        }}

        navigation={context?.windowWidth < 992 ? false : true}
            
          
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
)}
  
    
    
    </>
  )


}

export default BlogSlider