import React, { useContext, useEffect, useState } from 'react'
import HomeSliderV2 from './HomeSliderV2'
import BannerBoxV2 from '../Banners/BannerBoxV2'
import { getData } from '../../utils/api';
import { myContext } from '../../App';
import HomeSliderV2Skeleton from '../../Pages/Skeleton/HomeSliderV2Skeleton';

 const images = import.meta.glob('../../assets/bannerV2/*.{png,jpg,jpeg,svg}', { eager: true });

const imageArray = Object.values(images);

const index = (props) => {
  const [getBanners , setBanners] = useState([])
  const context = useContext(myContext)
  const [isLoading, setIsLoading] = useState(true);  
  //todo:test
const getBanner = async () => {
  setIsLoading(true);

  try {
    const res = await getData("/api/bannerV1/");
    setBanners(res?.data || []);
  } catch (error) {
    console.error("Error fetching banners:", error);
    alertBox("error", "Failed to fetch banners");
  } finally {
    setIsLoading(false);
  }
};

  // const getBanner = async () => {
  // setIsLoading(true);
  //   const res = await  getData("/api/bannerV1/")
  //   .then((res)=>{setBanners(res?.data)})
  //   .finally(() => setIsLoading(false));  

  // }
  useEffect(()=>{
      getBanner()
  },[])
  return (
    <>

    <section className='lg:!py-6 '>
{isLoading 
  ?
   <HomeSliderV2Skeleton />
    : 
     <div className="container flex gap-1 lg:gap-5 lg:h-[72vh]  ">
        <div className={`part1 ${context?.windowWidth < 992 ? 'w-[100%]' : 'w-[70%]'}  bg-white`}>
       <HomeSliderV2/>
        </div>
        {
          context?.windowWidth > 992 &&
          <div className="part2 w-[30%]  flex item-center lg:justify-between flex-col gap:4 ">
        {
          getBanners?.slice(2,4)?.map((item,ind)=>{
            return(
             <BannerBoxV2 data={item} key={ind[0]} link={"/"}   />
            )
   
          })
        }
      
      

      </div>

        }
       
    </div>
}

   
    </section>
   
    </>
  )
  
}

export default index