import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Navigation } from 'swiper/modules';
import { getData } from '../../utils/api';



const HomeCatSlider = () => {
  const [catData , setCatData] = useState([])
const getCategory =  async () => {
    const res = await getData(`/api/category/`).then((res)=>{
      setCatData(res?.data)
    })
  }
  useEffect(()=>{
    getCategory();
  },[])


  return (
  
   
  

    
    <div className='homeCatSlider !py-15 px-4 md:px-1 '>
        <div className="container !overflow-visible">
<Swiper
        slidesPerView={8}
        spaceBetween={10}
        
        modules={[Navigation]}
        navigation={true}
        className="mySwiper !overflow-visible"
      >

{catData?.map((cat, idx) => (
            <SwiperSlide key={idx} className='!overflow-visible'>
              <Link to={`/productListing?catId=${cat?._id}`} >
                <div className="relative bg-white shadow-md rounded-2xl pt-16 pb-6 px-4 flex flex-col 
                !flex-wrap items-center transition hover:shadow-gray-400 w-[150px] h-[180px] mx-auto">
                  {/* Overlapping Image */}
                  <div className="absolute -top-10 w-[115px] h-[115px] rounded-full overflow-hidden border-1 border-white shadow-md">
                    <img
                      src={cat.images}
                      alt={cat.name}
                      className="w-full h-full object-cover "
                    />
                  </div>

                  {/* Title */}
                  <h3 className="!mt-25 text-[15px] font-semibold text-gray-900 text-center">
                    {cat.name}
                  </h3>
                </div>
              </Link>
            </SwiperSlide>
          ))}


 </Swiper>
        </div>
    </div>
  )
}

export default HomeCatSlider