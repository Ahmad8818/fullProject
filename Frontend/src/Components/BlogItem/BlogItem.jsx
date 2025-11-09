import React from 'react'
import { IoMdTime } from "react-icons/io";
import { Link } from 'react-router-dom';
import { IoIosArrowForward } from "react-icons/io";
const BlogItem = ({data}) => {
  const getPlainText = (html) => {
  const tempDiv = document.createElement("div");
  tempDiv.innerHTML = html;
  return tempDiv.textContent || tempDiv.innerText || "";
};
  return (
    <>
    
    <div className="blogItem group   ">
      <Link to='/BlogData'>
<div className="imgWrapper w-full overflow-hidden rounded-md relative cursor-pointer  ">
    <img src={data?.images[0]} alt="blogImage"
     className='w-full h-[30vh] object-cover transition-all group-hover:scale-105  group-hover:rotate-1  ' />
     <span className=' flex items-center justify-center text-[white] bottom-[15px] right-[15px] absolute !z-50
     bg-[#ff5252] rounded-md !p-1 text-[12px] font-[600] gap-1 '>
<IoMdTime className='text-[16px]  ' /> {data?.createdAt?.split("T")[0]}
     </span>
     
</div>
<div className="info ">
<h2 className='text-[15px] font-[600] text-black !pt-4 '>
    <Link className='link transition'>{data?.title}</Link>
    </h2>
<p className="text-gray-700 line-clamp-4">
      {getPlainText(data.description)}
    </p>
 <Link to='/BlogData' className=' link text-[14px] font-[400] text-[#000000de] underline flex items-center  gap-1'>
 Read More <IoIosArrowForward  /> </Link>
</div>
</Link>
    </div>
    </>
  )
}

export default BlogItem