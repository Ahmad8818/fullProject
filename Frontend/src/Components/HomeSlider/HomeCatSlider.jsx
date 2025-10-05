import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Navigation } from 'swiper/modules';
import { getData } from '../../utils/api';


// const categories = [
//   {
//     title: 'Men Wear',
//     image: 'https://img.kwcdn.com/product/fancy/57e5e1a6-9de1-4ff1-9b3e-ef7a8bf4a140.jpg?imageView2/2/w/1300/q/90/format/webp', // Replace with actual image paths
//   },
//   {
//     title: 'Women Wear',
//     image: 'https://img.kwcdn.com/product/fancy/27895c78-003e-44d6-9972-5a9e386523ad.jpg?imageView2/2/w/150/q/50/format/webp',
//   },
//   {
//     title: 'Watches',
//     image: 'https://img.kwcdn.com/product/open/5df83b1a6d794107a32eee222ae97cbf-goods.jpeg?imageView2/2/w/1300/q/90/format/webp',
//   },
//   {
//     title: 'Women Bags',
//     image: 'https://img.kwcdn.com/product/fancy/ddbfca26-8984-479c-96b8-172a4d980e7b.jpg?imageView2/2/w/1300/q/90/format/webp',
//   },
//   {
//     title: 'Mobile Accessories',
//     image: 'https://img.kwcdn.com/product/fancy/d0b11a90-c6c6-4277-98f7-d5ad84614a26.jpg?imageView2/2/w/1300/q/90/format/webp',
//   },
//   {
//     title: 'Men Shoes',
//     image: 'https://img.kwcdn.com/product/fancy/7dd00fd5-b0a1-433c-ab28-5ce3db7d30ce.jpg?imageView2/2/w/500/q/70/format/webp',
//   },
//   {
//     title: 'KItchen',
//     image: 'https://img.kwcdn.com/product/fancy/79d36e6c-422e-4b89-a713-8133c16c4bb1.jpg?imageView2/2/w/1300/q/90/format/webp',
//   },
//    {
//     title: 'Beauty',
//     image: 'https://img.kwcdn.com/product/fancy/061ce385-956e-4b20-8993-0d942f80524d.jpg?imageView2/2/w/1300/q/90/format/webp',
//   },
//    {
//     title: 'Laundry Storage',
//     image: 'https://img.kwcdn.com/product/open/79a394904fb740b3a338d3e52c7ed5ae-goods.jpeg?imageView2/2/w/1300/q/90/format/webp',
//   },
//    {
//     title: 'Kids Wear',
//     image: 'https://serviceapi.spicezgold.com/download/1748955908049_NewProject(13).jpg',
//   },
//    {
//     title: 'Kids Wear',
//     image: 'https://serviceapi.spicezgold.com/download/1748955908049_NewProject(13).jpg',
//   },
//    {
//     title: 'Kids Wear',
//     image: 'https://serviceapi.spicezgold.com/download/1748955908049_NewProject(13).jpg',
//   },
// ];

const HomeCatSlider = () => {
  const [catData , setCatData] = useState([])
const getCategory =  async () => {
    const res = await getData(`/api/category/`).then((res)=>{
      setCatData(res?.data)
      console.log(res?.data)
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
              <Link to="/">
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