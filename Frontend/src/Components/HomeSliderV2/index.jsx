import React from 'react'
import HomeSliderV2 from './HomeSliderV2'
import BannerBoxV2 from '../Banners/BannerBoxV2'

 const images = import.meta.glob('../../assets/bannerV2/*.{png,jpg,jpeg,svg}', { eager: true });

const imageArray = Object.values(images);

const index = (props) => {
  return (
    <>
    <section className='!py-6 '>
    <div className="container flex  gap-5 h-[72vh]  ">
        <div className="part1 w-[70%] bg-white ">
       <HomeSliderV2/>
        </div>
       <div className="part2 w-[30%] flex itam-center justify-between flex-col gap-4">
        
      <BannerBoxV2 info='left'  img={imageArray[1].default} link={"/"}  />
      <BannerBoxV2 info='right'  img={imageArray[2].default} link={"/"}  />
      

      </div>
    </div>
    </section>
   
    </>
  )
}

export default index