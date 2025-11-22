import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { FreeMode, Navigation } from 'swiper/modules';
import { getData } from '../../utils/api';
import { myContext } from '../../App';
import HomeCatSliderSkeleton from '../../Pages/Skeleton/HomeCatSliderSkeleton';



const HomeCatSlider = () => {
const context = useContext(myContext)
const [catData , setCatData] = useState([])
const [isLoading, setIsLoading] = useState(true);  

// const getCategory =  async () => {
//   setIsLoading(true);
// const res = await getData(`/api/category/`)
// .then((res)=>{setCatData(res?.data)})
// .finally(() => setIsLoading(false));  

//   }
const getCategory = async () => {
  try {
    setIsLoading(true);

    const res = await getData("/api/category/");
    setCatData(res?.data);

  } catch (error) {
    console.error("Category Fetch Error:", error);
  } finally {
    setIsLoading(false);
  }
};

  useEffect(()=>{
    getCategory();
  },[])


  return (
   
    <div className='homeCatSlider !py-10 sm:!py-12 !px-4 md:!px-6 lg:!px-10 '>
      
  <>
    {isLoading ? (
      <HomeCatSliderSkeleton />
    ) : (
      <div className="container !mx-auto  !overflow-visible">
<Swiper
        slidesPerView={8}
        spaceBetween={10}
        modules={[Navigation,FreeMode]}
        freeMode={true}
        breakpoints={{
          300:{
            slidesPerView:3,
            spaceBetween:10,
          },
          500:{
            slidesPerView:4.8,
            spaceBetween:10,
          },
          750:{
            slidesPerView:4,
            spaceBetween:10,
          },
          900:{
            slidesPerView:5.2,
            spaceBetween:10,
          },
          1100:{
            slidesPerView:7,
            spaceBetween:10,
          },

        }}

        navigation={context?.windowWidth < 992 ? false : true}

        className="mySwiper !overflow-visible"
      >

{catData?.map((cat, idx) => (
            <SwiperSlide key={idx} className='!overflow-visible'>
              <Link to={`/productListing?catId=${cat?._id}`} >
                <div className="w-[90px] sm:!w-[110px] md:!w-[140px] lg:w-[160px] 
                   h-[100px] sm:h-[140px] md:h-[160px] lg:h-[180] relative bg-white shadow-md rounded-2xl !pt-13 lg:!pt-20 !pb-6 !px-4 flex flex-col 
                !flex-wrap    items-center transition hover:shadow-gray-400   mx-auto">
                  {/* Overlapping Image */}
                  <div className="   w-[70px] sm:w-[90px] md:w-[110px] lg:w-[130px] h-[70px] sm:h-[100px] md:h-[110px] lg:h-[130px] absolute -top-8  md:-top-9 lg:-top-12   rounded-full overflow-hidden border-1 border-white shadow-md">
                    <img
                      src={cat.images}
                      alt={cat.name}
                      className="w-full h-full object-cover "
                    />
                  </div>

                  {/* Title */}
                  <h3 className="!mt-1 sm:!mt-6 md:!mt-10 lg:!mt-6 text-[13px] sm:text-[10px] md:text-[13px] lg:text-[18px] font-semibold text-gray-800 text-center  ">
                    {cat.name}
                  </h3>
                </div>
              </Link>
            </SwiperSlide>
          ))}


 </Swiper>
        </div>
    )}
  </>
 

        
    </div>
  )

   
}

export default HomeCatSlider