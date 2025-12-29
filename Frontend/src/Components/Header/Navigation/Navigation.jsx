
import React ,{useContext, useEffect, useState} from 'react'
import '../Navigation/style.css'
import { Button } from '@mui/material'
import { AiOutlineMenuFold } from "react-icons/ai";
import { FaAngleDown } from "react-icons/fa6";
import {Link} from 'react-router-dom';
import { GoRocket } from "react-icons/go";
import CatageroyPannel from './CatageroyPannel';
import { getData } from '../../../utils/api';
import { myContext } from '../../../App';
const Navigation = () => {
  const context =useContext(myContext)
const [catData , setCatData] = useState([])
const [openCategory, setOpenCategory] = useState(null);
const catData1 = Array.isArray(catData) ? catData : [];
const [openSubCategory, setOpenSubCategory] = useState(null); // NEW state for 2nd level collapse
const [open, setOpen] = useState(false);
const getCategory =  async () => {
    const res = await getData(`/api/category/`).then((res)=>{
      setCatData(res?.data)
    })
  }
  useEffect(()=>{
    try {
    getCategory();
      
    } catch (error) {
      console.error(`navigation get category ${error}`)
    }
  },[])
  const toggleCategory = (ind) => {
    setOpenCategory(openCategory === ind ? null : ind);
    setOpenSubCategory(null); // close all subcategories when switching main category
  };
  const toggleSubCategory = (ind) => {
    setOpenSubCategory(openSubCategory === ind ? null : ind);
  };
const opencatPan = ()=>{
    setOpen(true);
}
  return (
    <>
    <header className='navigation py-2 bg-[#FDFDFD] border-b-2  border-gray-100   '>
        <div className="container flex items-center justify-end gap-8   ">
           {
            context?.windowWidth > 992 && 
            <div className="col1 w-[20%] ">
                <Button onClick={opencatPan} className='w-full gap-2 !text-[13px] !text-[#000000cb] !font-bold  ' >
                    <AiOutlineMenuFold className='!font-bold text-[18px]  ' /> Shop by Catagories
                 <FaAngleDown className='font-bold ml-auto text-[13px] ' /></Button>
            </div> 

           }
            
            <div className="col2 w-[100%] lg:w-[60%] lg:overflow-hidden  ">
                <ul className='flex items-center gap-2 menu  ' >
                    <li className='list-none '>
                        <Link to ='/' className='link  transition text-[14px] font-[500] '>
                        <Button className='link transition !font-bold !text-gray-600 hover:!text-[#ff5252] '>Home</Button>
                         </Link>
                  
                    </li>
                    {/* Fashion */}
                    {
                        catData?.map((cat , catInd)=>{
                          return(
                            // to ={`/productListing/${cat?._id}`}
                             <li  key={catInd} className='list-none relative '>
                       <Link to={`/productListing?catId=${cat?._id}`}  className='link  transition text-[14px] font-[500] '>
                        <Button className='link transition !font-bold !text-gray-600 hover:!text-[#ff5252] '>{cat.name}</Button>
                        </Link>

                        <div className="submenu  top-[120%] left-[0%] min-w-[200px] bg-white shadow-md absolute opacity-0 transition-all ">
                       {
                         Array.isArray(cat?.children) && cat.children.length > 0 &&(
                             cat.children?.map((subCat , subInd)=>{
                                return(
                     <ul>
                        <li key={`${catInd}-${subInd}`}  className='list-none w-full' >
                            {/* Men menu */}
                            {/* to ={`/productListing/${subCat?._id}`} */}
                            <Link to={`/productListing?subCatId=${subCat?._id}`}   className='w-full'> 
                             <Button className='!text-[rgba(0,0,0,0.8)] w-full !rounded-none !text-left !justify-start hover:!text-[#ff5252]'>{subCat.name}</Button>
                            </Link>
                            
                            {/*  inner submenu*/}
                             <div className="submenu top-[0%] left-[100%] min-w-[200px] bg-white shadow-md absolute opacity-0 transition-all ">
                       {
                         Array.isArray(subCat?.children) && subCat.children.length > 0 &&(
                             subCat.children?.map((thirdCat , thirdInd)=>{ 
                                return(
                                    <ul>
                        <li  key={`${catInd}-${subInd}-${thirdInd}`} className='list-none w-full' >
                          {/* to ={`/productListing/${thirdCat?._id}`} */}
                            <Link to={`/productListing?thirdSubCatId=${thirdCat?._id}`}   className='w-full'> 
                             <Button className='!text-[rgba(0,0,0,0.8)] w-full !rounded-none !text-left !justify-start hover:!text-[#ff5252]'>{thirdCat.name}</Button>
                            </Link>
                        </li>
                       </ul>
                        )})) }
                       

                        </div>
                           
                           
                        </li>
                         </ul>
                                )
                             })
                         )
                       }
                      

                        </div>
 
                    </li>
                          )  
                        })
                    }
                     
                    
                     
                   
                </ul>
            </div>
            <div className="col3 sm:w-[1px] lg:!w-[20%] hidden lg:block   ">
              <p className='text-[14px] font-[500] text-[#00000085] flex gap-2 items-center   '> <GoRocket className='text-[18px]  ' />Free International Delivery</p>
            </div>
        </div>
    </header> 
    <CatageroyPannel open={open} setOpen={setOpen} />
    </>
    
  )
}

export default Navigation