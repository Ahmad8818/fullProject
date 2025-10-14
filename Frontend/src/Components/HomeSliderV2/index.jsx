import React, { useEffect, useState } from 'react'
import HomeSliderV2 from './HomeSliderV2'
import BannerBoxV2 from '../Banners/BannerBoxV2'
import { getData } from '../../utils/api';

 const images = import.meta.glob('../../assets/bannerV2/*.{png,jpg,jpeg,svg}', { eager: true });

const imageArray = Object.values(images);

const index = (props) => {
  const [getBanners , setBanners] = useState([])
  const getBanner = async () => {
     const res = await  getData("/api/bannerV1/").then((res)=>{
         console.log( "bannersDataV2" ,res.data)
          setBanners(res?.data)
      })
  }
  useEffect(()=>{
      getBanner()
  },[])
  return (
    <>
    <section className='!py-6 '>
    <div className="container flex  gap-5 h-[72vh]  ">
        <div className="part1 w-[70%] bg-white ">
       <HomeSliderV2/>
        </div>
       <div className="part2 w-[30%] flex itam-center justify-between flex-col gap-4">
        {
          getBanners?.slice(2,4)?.map((item,ind)=>{
            return(
             <BannerBoxV2 data={item} key={ind[0]} link={"/"}   />
            )
   
          })
        }
      
      

      </div>
    </div>
    </section>
   
    </>
  )
}

export default index