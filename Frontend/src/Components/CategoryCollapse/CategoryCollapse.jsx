import React , { useContext, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Button from '@mui/material/Button';
import { FiMinusSquare } from "react-icons/fi";
import { FaRegSquarePlus } from "react-icons/fa6";
import { getData } from '../../utils/api';
import { myContext } from '../../App';

const CategoryCollapse = (props) => {
const [catData , setCatData] = useState([])
const [openCategory, setOpenCategory] = useState(null);
const catData1 = Array.isArray(catData) ? catData : [];
const [openSubCategory, setOpenSubCategory] = useState(null); 
const context = useContext(myContext)
const navigate  = useNavigate();

  const getCategory =  async () => {
    const res = await getData(`/api/category/`).then((res)=>{
      setCatData(res?.data)
      console.log(res?.data)
    })
  }
  useEffect(()=>{
    try {
    getCategory();
      
    } catch (error) {
      console.log(`error in category collapse ${error}`)
    }
  },[])
  

     const toggleDrawer = (newOpen) => () => {
    setOpen(newOpen);
  };
  const toggleCategory = (ind) => {
    setOpenCategory(openCategory === ind ? null : ind);
    setOpenSubCategory(null); // close all subcategories when switching main category
  };
  const toggleSubCategory = (ind) => {
    setOpenSubCategory(openSubCategory === ind ? null : ind);
  };

  
  
  return (
  <>
     <div className="scroll ">
        <ul className='w-full'>
          
          {
            catData?.map(( cat,catInd ) =>{
              return(
          <li key={catInd} className='list-none flex items-center relative top-[10px] flex-col '>
            {/* first level */}
            <Link  
            to={`/productListing?catId=${cat?._id}`} 
            className='w-full' onClick={() => { toggleCategory(catInd) }} > 
              <Button 
              onClick={props?.toggleDrawer(false)}
               className='w-full !text-left !text-[black] !justify-start !px-3 '>
              {cat?.name ?? "Unnamed Category"}
              </Button>
            </Link>
            
            {
             openCategory === catInd ?
                <FiMinusSquare
                 onClick={() => { toggleCategory(catInd) }}
                  className='absolute !top-[10px] right-[15px] cursor-pointer ' />
                :
                <FaRegSquarePlus 
                onClick={() => { toggleCategory(catInd) }}
                 className='absolute !top-[10px] right-[15px] cursor-pointer ' />
            }

             {/* second level */}
             {
             
             }
             
            {openCategory === catInd && (
              Array.isArray(cat?.children) && cat.children.length > 0 &&(
                cat.children?.map((subCat , subInd)=>{
                  return(
                    
              <ul  className='submenue w-full !pl-2 '>

                <li key={`${catInd}-${subInd}`} className='list-none relative mb-1 '>
                  <Link
                   to={`/productListing?subCatId=${subCat?._id}`} 
                  className='w-full' onClick={() => { toggleSubCategory( subInd) }} >
                     <Button
                       onClick={props?.toggleDrawer(false)}
                       className='w-full !text-left !text-[black] !justify-start !px-3 '>
                        {subCat?.name}</Button>
                     </Link>
                  {
                    toggleSubCategory ===  subInd?
                      <FiMinusSquare 
                      onClick={() => { toggleSubCategory( subInd) }} 
                      className='absolute !top-[10px] right-[15px] cursor-pointer ' />
                      :
                      <FaRegSquarePlus
                       onClick={() => { toggleSubCategory( subInd) }}
                        className='absolute !top-[10px] right-[15px] cursor-pointer ' />
                  }



                </li>
                {/* third Level */}
                {
                 
                  openSubCategory ===subInd &&
                  
                    Array.isArray(subCat?.children) && subCat.children.length > 0 && (
                       subCat.children?.map((thirdCat , thirdInd)=>{
                        return(
                   <ul key={`${catInd}-${subInd}-${thirdInd}`} className=' w-full !pl-3 '>
                    <li   
                    key={`${catInd}-${subInd}-${thirdInd}`}
                    className='list-none relative !mb-1 '>
                      <Link 
                       to={`/productListing?thirdSubCatId=${thirdCat?._id}`} 
                        className='link w-full !text-left  !justify-start !px-3 transition text-[14px] '>
                          <Button
                           onClick={props?.toggleDrawer(false)}
                          className='w-full !text-left !text-[black] !justify-start !px-3 '
                          >
                        {thirdCat?.name}
                          </Button>
                      </Link>
                    </li>
                    
                   </ul>
                        )
                       })
                    )
                  
                 
                }

              </ul>
                  )
                })
              ) 

            )
            }
          </li>
              )
            })
           
            
          }
          

           


           

        </ul>
      </div>
    
    </>
  )

}

export default CategoryCollapse