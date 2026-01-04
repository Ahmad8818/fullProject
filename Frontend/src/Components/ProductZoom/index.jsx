import React, { useContext, useRef, useState } from 'react'
import InnerImageZoom from 'react-inner-image-zoom';
import 'react-inner-image-zoom/lib/styles.min.css';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation  } from 'swiper/modules';
import './Style.css'
import { myContext } from '../../App';
const ProductZoom = (props) => {
    const [slideIndex ,setSlideIndex] = useState(0)
    const zoomSlideBig = useRef();
    const zoomSlideSml = useRef();
const goto = (i)=>{
setSlideIndex(i)
zoomSlideSml.current.swiper.slideTo(i)
zoomSlideBig.current.swiper.slideTo(i)


}
const context = useContext(myContext)

  // return (
  //   <>
     
  //   <div className="flex gap-3   ">
  //       <div className="slider h-auto w-[15%] flex  ">
  //        <Swiper
  //        ref={zoomSlideSml}
  //        slidesPerView={4}
  //        spaceBetween={10}
  //         navigation={context?.windowWidth < 992 ? false : true} 
  //       //   direction={context?.windowWidth < 992 ? 'horizantal' : 'vertical'}
  //         direction={ 'vertical'}

  //         modules={[Navigation ]}
  //         className="zoomProThumbSlider homeCatSlider h-[55vh] sm:!h-[50vh] md:!h-[70vh] lg:h-[450px] !overflow-hidden ">

  //           {
  //               props?.images?.map((item ,ind)=>{
  //                   return(
  //              <SwiperSlide>
  //               <div className={`item rounded-md overflow-hidden cursor-pointer group
  //              ${slideIndex===ind ? "opacity-100" : "opacity-30"}`} 
  //               onClick={()=> goto(ind)  }>
  //                   <img src={item} />
  //               </div>
  //           </SwiperSlide>
  //                   )
                
  //               })
  //           }
            
            
  //           </Swiper>
  //       </div>
  //       <div className="zoomContainer w-[85%]  h-auto  lg:h-[500px] overflow-hidden rounded-md ">
  //            <Swiper
  //            ref={zoomSlideBig}
  //        slidesPerView={1}
  //        spaceBetween={0}
  //         navigation={false} 
         
  //         className=" ">
  //         {
  //           props?.images?.map((item , ind)=>{
  //               return(
  //                        <SwiperSlide>
  //       <InnerImageZoom 
  //       src={item}
  //       zoomType='hover' zoomScale={1}  />
  //   </SwiperSlide>
  //               )
      
  //           })
  //         }  
     
    
  //           </Swiper>
  //       </div>
      
  //   </div>
  
  //   </>
  // )

    return (
    <>
     
    <div className="flex flex-col lg:flex-row gap-3 w-full   ">
      
        <div className="slider w-full lg:w-[15%] lg:h-[470px]">
  <Swiper
    ref={zoomSlideSml}
    slidesPerView={context?.windowWidth < 992 ? 4 : 4}
    spaceBetween={10}
    navigation={context?.windowWidth >= 992}
    direction={context?.windowWidth < 992 ? "horizontal" : "vertical"}
    modules={[Navigation]}
    className="
      zoomProThumbSlider
      h-auto
      lg:h-full
      overflow-hidden
      
    "
  >
    {props?.images?.map((item, ind) => (
      <SwiperSlide key={ind}>
        <div
          className={`item rounded-md overflow-hidden cursor-pointer
          ${slideIndex === ind ? "opacity-100" : "opacity-40"}`}
          onClick={() => goto(ind)}
        >
          <img src={item} className="w-full h-full object-cover" />
        </div>
      </SwiperSlide>
    ))}
  </Swiper>
</div>

       <div className="
  zoomContainer
  w-full
  lg:w-[85%]
  h-[300px]
  sm:h-[400px]
  lg:h-[500px]
  overflow-hidden
  rounded-md
">
  <Swiper
    ref={zoomSlideBig}
    slidesPerView={1}
    navigation={false}
  >
    {props?.images?.map((item, ind) => (
      <SwiperSlide key={ind}>
        <InnerImageZoom
          src={item}
          zoomType="hover"
          zoomScale={1.2}
          className="w-full h-full object-contain"
        />
      </SwiperSlide>
    ))}
  </Swiper>
</div>

      
    </div>
  
    </>
  )
}

export default ProductZoom