// import React, { useContext } from 'react'
// import { Swiper, SwiperSlide } from 'swiper/react';
// import 'swiper/css';
// import 'swiper/css/navigation';
// import { Navigation ,Autoplay,FreeMode } from 'swiper/modules';
// import { useEffect } from 'react';
// import { useState } from 'react';
// import { myContext } from '../../App';
// import { getData } from '../../utils/api';
// import HomeSlideSkeleton from '../../Pages/Skeleton/HomeSlideSkeleton';
// import { vh } from 'framer-motion';

// const homeSlider = () => {
//    const context = useContext(myContext)
//    const [slideData,setSlideData] = useState([])
//    const [isLoading, setIsLoading] = useState(false) 
   
// useEffect(()=>{
//    getData("/api/slide/").then((res)=>{
//     setIsLoading(true)
//       setSlideData(res?.data)
//       setIsLoading(false)
//    })
// },[])


//   return (
    
//      <div className="homeSlider !py-4  !border-none  ">
//  {isLoading ? (
//   <> 
//   <div className="h-[75vh] w-full">
//     <HomeSlideSkeleton/>
//   </div>
// </>
//   ) : (
//    <>
//    <div className="container  shadow-md">
    
//         <Swiper 
//         spaceBetween={10} 
//         modules={[Navigation,FreeMode,Autoplay]}
//         freeMode={true}
//         breakpoints={{
//           300:{
//             slidesPerView:1,
//             spaceBetween:10,
//           },
//           500:{
//             slidesPerView:1,
//             spaceBetween:10,
//           },
//           750:{
//             slidesPerView:1,
//             spaceBetween:10,
//           },
//           900:{
//             slidesPerView:1,
//             spaceBetween:10,
//           },
//           1100:{
//             slidesPerView:1,
//             spaceBetween:10,
//           },

//         }}

//         navigation={context?.windowWidth < 992 ? false : true}
//         autoplay={{
//             delay: 2000, 
//             disableOnInteraction: false, 
//              pauseOnMouseEnter: true,
           
//           }}
//           speed={800}
//           loop={true} 
//         className="mainSlider mySwiper  ">
//          {
//             slideData.length !== 0 && slideData.map((slide, ind)=>{
//                return(
//                  <SwiperSlide>
//           <div className="item rounded-sm lg:rounded-[20px] overflow-hidden   " key={ind}>
//           <img src={slide?.images} alt={`images${ind}`} className='w-full max-h-[65vh] object-cover' />
//            </div>
//         </SwiperSlide> 
//                )
//             }) 
//          }
        
        
//       </Swiper>
//       </div>
//    </>
                
//   )}

      
//      </div>
    

//   )
// }

// export default homeSlider



import React, { useContext, useEffect, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation, Autoplay, FreeMode } from 'swiper/modules';
import { myContext } from '../../App';
import { getData } from '../../utils/api';
import HomeSlideSkeleton from '../../Pages/Skeleton/HomeSlideSkeleton';

const HomeSlider = () => {

  const context = useContext(myContext);
  const [slideData, setSlideData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);  
//todo:test
useEffect(() => {
  const fetchSlides = async () => {
    setIsLoading(true);

    try {
      const res = await getData("/api/slide/");
      setSlideData(res?.data || []);
    } catch (error) {
      console.error("Error fetching slides:", error);
      alertBox("error", "Failed to fetch slides");
    } finally {
      setIsLoading(false);
    }
  };

  fetchSlides();
}, []);

  // useEffect(() => {

  //   setIsLoading(true);
    
  //   getData("/api/slide/")
  //     .then((res) => setSlideData(res?.data))
  //     .finally(() => setIsLoading(false)); // <-- FIX

  // }, []);

  return (
    <div className="homeSlider !py-4 !border-none">

      {isLoading ? (
         
          <HomeSlideSkeleton /> 
         
      ) : (
        <div className="container !py-4">

          <Swiper
            spaceBetween={10}
            modules={[Navigation, FreeMode, Autoplay]}
            freeMode={true}
            breakpoints={{
              300: { slidesPerView: 1 },
              500: { slidesPerView: 1 },
              750: { slidesPerView: 1 },
              900: { slidesPerView: 1 },
              1100: { slidesPerView: 1 },
            }}
            navigation={context?.windowWidth < 992 ? false : true}
            autoplay={{
              delay: 2000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            speed={800}
            loop={true}
            className="mainSlider mySwiper"
          >
            {slideData.length !== 0 &&
              slideData.map((slide, ind) => (
                <SwiperSlide key={ind}>
                  <div className="item rounded-sm lg:rounded-[20px] overflow-hidden">
                    <img
                      src={slide?.images}
                      alt={`images${ind}`}
                      className="w-full max-h-[65vh] object-cover"
                    />
                  </div>
                </SwiperSlide>
              ))
            }
          </Swiper>

        </div>
      )}
    </div>
  );
}

export default HomeSlider;
