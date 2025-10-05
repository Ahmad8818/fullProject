import React, { useRef, useState } from 'react'
import InnerImageZoom from 'react-inner-image-zoom';
import 'react-inner-image-zoom/lib/styles.min.css';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation  } from 'swiper/modules';
import './Style.css'
const ProductZoom = (props) => {
    const [slideIndex ,setSlideIndex] = useState(0)
    const zoomSlideBig = useRef();
    const zoomSlideSml = useRef();
const goto = (i)=>{
setSlideIndex(i)
zoomSlideSml.current.swiper.slideTo(i)
zoomSlideBig.current.swiper.slideTo(i)


}


  return (
    <>
     
    <div className="flex gap-3   ">
        <div className="slider w-[15%]  flex  ">
         <Swiper
         ref={zoomSlideSml}
         slidesPerView={4}
         spaceBetween={10}
          navigation={true} 
          direction={'vertical'}
          modules={[Navigation ]}
          className="zoomProThumbSlider homeCatSlider  h-[450px]  overflow-hidden ">

            {
                props?.images?.map((item ,ind)=>{
                    return(
               <SwiperSlide>
                <div className={`item rounded-md overflow-hidden cursor-pointer group
               ${slideIndex===ind ? "opacity-100" : "opacity-30"}`} 
                onClick={()=> goto(ind)  }>
                    <img src={item} />
                </div>
            </SwiperSlide>
                    )
                
                })
            }
            
             {/* <SwiperSlide>
                <div className={`item rounded-md overflow-hidden cursor-pointer group
               ${slideIndex===1 ? "opacity-100" : "opacity-30"}`}
                onClick={()=> goto(1)  }>
                    <img src="https://serviceapi.spicezgold.com/download/1742462909158_gdgd2.jpg" alt="productdedailzoom" />
                </div>
            </SwiperSlide>             
             <SwiperSlide>
                <div className={`item rounded-md overflow-hidden cursor-pointer group
               ${slideIndex===2 ? "opacity-100" : "opacity-30"}`}
                onClick={()=> goto(2)  }>
                    <img src="https://serviceapi.spicezgold.com/download/1742462909161_gdgd3.jpg" alt="productdetailzoom" />
                </div>
            </SwiperSlide>
             <SwiperSlide>
                <div className={`item rounded-md overflow-hidden cursor-pointer group
               ${slideIndex===3 ? "opacity-100" : "opacity-30"}`} 
                onClick={()=> goto(3)  }>
                    <img src="https://serviceapi.spicezgold.com/download/1742462909162_gdgd4.jpg" alt="productdetailzoom" />
                </div>
            </SwiperSlide>
             <SwiperSlide>
                <div className={`item rounded-md overflow-hidden cursor-pointer group
               ${slideIndex===4 ? "opacity-100" : "opacity-30"}`} 
                onClick={()=> goto(4)  }>
                    <img src="https://serviceapi.spicezgold.com/download/1742453278959_fgfg1.jpg" alt="productdetailzoom" />
                </div>
            </SwiperSlide> */}
            </Swiper>
        </div>
        <div className="zoomContainer w-[85%] h-[500px] overflow-hidden rounded-md ">
             <Swiper
             ref={zoomSlideBig}
         slidesPerView={1}
         spaceBetween={0}
          navigation={false} 
         
          className=" ">
          {
            props?.images?.map((item , ind)=>{
                return(
                         <SwiperSlide>
        <InnerImageZoom 
        src={item}
        zoomType='hover' zoomScale={1}  />
    </SwiperSlide>
                )
      
            })
          }  
     
    {/* <SwiperSlide>
        <InnerImageZoom 
        src="https://serviceapi.spicezgold.com/download/1742462909158_gdgd2.jpg"
        zoomType='hover' zoomScale={1}  />
    </SwiperSlide>
    <SwiperSlide>
        <InnerImageZoom 
        src="https://serviceapi.spicezgold.com/download/1742462909161_gdgd3.jpg"
        zoomType='hover' zoomScale={1}  />
    </SwiperSlide>
    <SwiperSlide>
        <InnerImageZoom 
        src="https://serviceapi.spicezgold.com/download/1742462909162_gdgd4.jpg"
        zoomType='hover' zoomScale={1}  />
    </SwiperSlide>
    <SwiperSlide>
        <InnerImageZoom 
        src="https://serviceapi.spicezgold.com/download/1742453278959_fgfg1.jpg"
        zoomType='hover' zoomScale={1}  />
    </SwiperSlide> */}
            </Swiper>
        </div>
      
    </div>
  
    </>
  )
}

export default ProductZoom