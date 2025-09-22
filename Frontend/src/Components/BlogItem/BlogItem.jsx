import React from 'react'
import { IoMdTime } from "react-icons/io";
import { Link } from 'react-router-dom';
import { IoIosArrowForward } from "react-icons/io";
const BlogItem = () => {
  return (
    <>
    <div className="blogItem group   ">
<div className="imgWrapper w-full overflow-hidden rounded-md relative cursor-pointer  ">
    <img src="https://serviceapi.spicezgold.com/download/1750304462017_1000005912.jpg" alt="blogImage"
     className='w-full transition-all group-hover:scale-105  group-hover:rotate-1  ' />
     <span className=' flex items-center justify-center text-[white] bottom-[15px] right-[15px] absolute !z-50
     bg-[#ff5252] rounded-md !p-1 text-[12px] font-[600] gap-1 '>
<IoMdTime className='text-[16px]  ' /> 5 April,2025
     </span>
     {/* <span className=' flex items-center justify-center text-[white] buttom-[15px] right-[15px] absolute !z-50
     bg-[#ff5252]  '>
      <IoMdTime /> 5 April,2025
     </span> */}
</div>
<div className="info ">
<h2 className='text-[15px] font-[600] text-black !pt-4 '>
    <Link className='link transition'>sustainable living through cutting-edge prefabricated homes</Link>
    </h2>
<p className='text-[15px]  font-[400] text-[#000000cc] !mb-3 !pt-3 '>Give2 lady of they such they sure it. Me contained explained my education.
 Vulgar as hearts by garret. Perceived determine departure explained no...
 </p>
 <Link to='/' className=' link text-[14px] font-[400] text-[#000000de] underline flex items-center  gap-1'>
 Read More <IoIosArrowForward  /> </Link>
</div>

    </div>
    </>
  )
}

export default BlogItem