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

  return (
    <>
     
    <div className="flex gap-3   ">
        <div className="slider w-[15%]  flex  ">
         <Swiper
         ref={zoomSlideSml}
         slidesPerView={4}
         spaceBetween={10}
          navigation={context?.windowWidth < 992 ? false : true} 
        //   direction={context?.windowWidth < 992 ? 'horizantal' : 'vertical'}
          direction={ 'vertical'}

          modules={[Navigation ]}
          className="zoomProThumbSlider homeCatSlider  h-auto lg:h-[450px]  overflow-hidden ">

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
            
            
            </Swiper>
        </div>
        <div className="zoomContainer w-[85%]  h-auto  lg:h-[500px] overflow-hidden rounded-md ">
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
     
    
            </Swiper>
        </div>
      
    </div>
  
    </>
  )
}

export default ProductZoom