import React , { useContext, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Button from '@mui/material/Button';
import { FiMinusSquare } from "react-icons/fi";
import { FaRegSquarePlus } from "react-icons/fa6";
import { getData } from '../../utils/api';
import { myContext } from '../../App';

const CategoryCollapse = () => {
  const [catData , setCatData] = useState([])
const context = useContext(myContext)
const navigate  = useNavigate();
  const getCategory =  async () => {
    const res = await getData(`/api/category/`).then((res)=>{
      setCatData(res?.data)
      console.log(res?.data)
    })
  }
  useEffect(()=>{
    getCategory();
  },[])
  const [openCategory, setOpenCategory] = useState(null);
  const catData1 = Array.isArray(catData) ? catData : [];
  const [openSubCategory, setOpenSubCategory] = useState(null); // NEW state for 2nd level collapse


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
     <div className="scroll">
        <ul className='w-full'>
          
          {
            catData?.map(( cat,catInd ) =>{
              return(
          <li key={catInd} className='list-none flex items-center relative top-[10px] flex-col '>
            {/* first level */}
            <Link to='/' className='w-full' onClick={() => { toggleCategory(catInd) }} > <Button className='w-full !text-left !text-[black] !justify-start !px-3 '>{cat?.name ?? "Unnamed Category"}</Button></Link>
            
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
              Array.isArray(cat?.children) && cat.children.length > 0 ?(
                cat.children?.map((subCat , subInd)=>{
                  return(
                    
              <ul  className='submenue w-full !pl-2 '>

                <li key={`${catInd}-${subInd}`} className='list-none relative mb-1 '>
                  <Link to='/' className='w-full' onClick={() => { toggleSubCategory( subInd) }} > <Button className='w-full !text-left !text-[black] !justify-start !px-3 '>{subCat?.name}</Button></Link>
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
                      <Link to='/' className='link w-full !text-left  !justify-start !px-3 transition text-[14px] '>{thirdCat?.name}</Link>
                    </li>
                    
                   </ul>
                        )
                       })
                    )
                  
                 
                }

              </ul>
                  )
                })
              ) :("hello")

            )
            }
          </li>
              )
            })
           
            
          }
          

           {/* <li className='list-none flex items-center relative top-[10px] flex-col '>
            <Link to='/' className='w-full' onClick={() => { openSubmenu(1) }} > <Button className='w-full !text-left !text-[black] !justify-start !px-3 '>OutWear</Button></Link>
            {
              submenuindex === 1 ?
                <FiMinusSquare onClick={() => { openSubmenu(1) }} className='absolute !top-[10px] right-[15px] cursor-pointer ' />
                :
                <FaRegSquarePlus onClick={() => { openSubmenu(1) }} className='absolute !top-[10px] right-[15px] cursor-pointer ' />
            }


            {submenuindex === 1 && (
              <ul className='submenue w-full !pl-2 '>
                <li className='list-none relative mb-1 '>
                  <Link to='/' className='w-full' onClick={() => { openInnerSubmenu(1) }}> <Button className='w-full !text-left !text-[black] !justify-start !px-3 '>appreal</Button></Link>
                  {
                    innersubmenuindex === 1 ?
                      <FiMinusSquare onClick={() => { openInnerSubmenu(1) }} className='absolute !top-[10px] right-[15px] cursor-pointer ' />
                      :
                      <FaRegSquarePlus onClick={() => { openInnerSubmenu(1) }} className='absolute !top-[10px] right-[15px] cursor-pointer ' />
                  }



                </li>
                {
                  innersubmenuindex === 1 &&
                  <ul className='submenu  w-full !pl-3 '>
                    <li className='list-none relative !mb-1  '>
                      <Link to='/' className='link w-full !text-left  !justify-start !px-3 transition text-[14px] '>Tshirt</Link>
                    </li>
                    <li className='list-none relative !mb-1'>
                      <Link to='/' className='link w-full !text-left  !justify-start !px-3 transition text-[14px] '>smart tablet</Link>
                    </li>
                    <li className='list-none relative !mb-1'>
                      <Link to='/' className='link w-full !text-left  !justify-start !px-3 transition text-[14px] '>leather bag</Link>
                    </li>
                    <li className='list-none relative !mb-1'>
                      <Link to='/' className='link w-full !text-left  !justify-start !px-3 transition text-[14px] '>roling dimond</Link>
                    </li>
                  </ul>
                }

              </ul>
            )
            }
          </li>

           <li className='list-none flex items-center relative top-[10px] flex-col '>
            <Link to='/' className='w-full'onClick={() => { openSubmenu(2) }} > <Button className='w-full !text-left !text-[black] !justify-start !px-3 '>Eloctronics</Button></Link>
            {
              submenuindex === 2 ?
                <FiMinusSquare onClick={() => { openSubmenu(2 ) }} className='absolute !top-[10px] right-[15px] cursor-pointer ' />
                :
                <FaRegSquarePlus onClick={() => { openSubmenu(2 ) }} className='absolute !top-[10px] right-[15px] cursor-pointer ' />
            }


            {submenuindex === 2  && (
              <ul className='submenue w-full !pl-2 '>
                <li className='list-none relative mb-1 '>
                  <Link to='/' className='w-full ' onClick={() => { openInnerSubmenu(2) }}> <Button className='w-full !text-left !text-[black] !justify-start !px-3 '>appreal</Button></Link>
                  {
                    innersubmenuindex === 2  ?
                      <FiMinusSquare onClick={() => { openInnerSubmenu(2 ) }} className='absolute !top-[10px] right-[15px] cursor-pointer ' />
                      :
                      <FaRegSquarePlus onClick={() => { openInnerSubmenu(2 ) }} className='absolute !top-[10px] right-[15px] cursor-pointer ' />
                  }



                </li>
                {
                  innersubmenuindex === 2  &&
                  <ul className='submenu  w-full !pl-3 '>
                    <li className='list-none relative !mb-1  '>
                      <Link to='/' className='link w-full !text-left  !justify-start !px-3 transition text-[14px] '>Tshirt</Link>
                    </li>
                    <li className='list-none relative !mb-1'>
                      <Link to='/' className='link w-full !text-left  !justify-start !px-3 transition text-[14px] '>smart tablet</Link>
                    </li>
                    <li className='list-none relative !mb-1'>
                      <Link to='/' className='link w-full !text-left  !justify-start !px-3 transition text-[14px] '>leather bag</Link>
                    </li>
                    <li className='list-none relative !mb-1'>
                      <Link to='/' className='link w-full !text-left  !justify-start !px-3 transition text-[14px] '>roling dimond</Link>
                    </li>
                  </ul>
                }

              </ul>
            )
            }
          </li>


           <li className='list-none flex items-center relative top-[10px] flex-col '>
            <Link to='/' className='w-full' onClick={() => { openSubmenu(3) }} > <Button className='w-full !text-left !text-[black] !justify-start !px-3 '>Bags</Button></Link>
            {
              submenuindex === 3?
                <FiMinusSquare onClick={() => { openSubmenu(3) }} className='absolute !top-[10px] right-[15px] cursor-pointer ' />
                :
                <FaRegSquarePlus onClick={() => { openSubmenu(3) }} className='absolute !top-[10px] right-[15px] cursor-pointer ' />
            }


            {submenuindex === 3 && (
              <ul className='submenue w-full !pl-2 '>
                <li className='list-none relative mb-1 '>
                  <Link to='/' className='w-full' onClick={() => { openInnerSubmenu(3) }} > <Button className='w-full !text-left !text-[black] !justify-start !px-3 '>appreal</Button></Link>
                  {
                    innersubmenuindex === 3 ?
                      <FiMinusSquare onClick={() => { openInnerSubmenu(3) }} className='absolute !top-[10px] right-[15px] cursor-pointer ' />
                      :
                      <FaRegSquarePlus onClick={() => { openInnerSubmenu(3) }} className='absolute !top-[10px] right-[15px] cursor-pointer ' />
                  }



                </li>
                {
                  innersubmenuindex === 3 &&
                  <ul className='submenu  w-full !pl-3 '>
                    <li className='list-none relative !mb-1  '>
                      <Link to='/' className='link w-full !text-left  !justify-start !px-3 transition text-[14px] '>Tshirt</Link>
                    </li>
                    <li className='list-none relative !mb-1'>
                      <Link to='/' className='link w-full !text-left  !justify-start !px-3 transition text-[14px] '>smart tablet</Link>
                    </li>
                    <li className='list-none relative !mb-1'>
                      <Link to='/' className='link w-full !text-left  !justify-start !px-3 transition text-[14px] '>leather bag</Link>
                    </li>
                    <li className='list-none relative !mb-1'>
                      <Link to='/' className='link w-full !text-left  !justify-start !px-3 transition text-[14px] '>roling dimond</Link>
                    </li>
                  </ul>
                }

              </ul>
            )
            }
          </li>


           <li className='list-none flex items-center relative top-[10px] flex-col '>
            <Link to='/' className='w-full' onClick={() => { openSubmenu(4) }} > <Button className='w-full !text-left !text-[black] !justify-start !px-3 '>footWear</Button></Link>
            {
              submenuindex === 4 ?
                <FiMinusSquare onClick={() => { openSubmenu(4) }} className='absolute !top-[10px] right-[15px] cursor-pointer ' />
                :
                <FaRegSquarePlus onClick={() => { openSubmenu(4) }} className='absolute !top-[10px] right-[15px] cursor-pointer ' />
            }


            {submenuindex === 4 && (
              <ul className='submenue w-full !pl-2 '>
                <li className='list-none relative mb-1 '>
                  <Link to='/' className='w-full'onClick={() => { openInnerSubmenu(4) }} > <Button className='w-full !text-left !text-[black] !justify-start !px-3 '>appreal</Button></Link>
                  {
                    innersubmenuindex === 4 ?
                      <FiMinusSquare onClick={() => { openInnerSubmenu(4) }} className='absolute !top-[10px] right-[15px] cursor-pointer ' />
                      :
                      <FaRegSquarePlus onClick={() => { openInnerSubmenu(4) }} className='absolute !top-[10px] right-[15px] cursor-pointer ' />
                  }



                </li>
                {
                  innersubmenuindex === 4 &&
                  <ul className='submenu  w-full !pl-3 '>
                    <li className='list-none relative !mb-1  '>
                      <Link to='/' className='link w-full !text-left  !justify-start !px-3 transition text-[14px] '>Tshirt</Link>
                    </li>
                    <li className='list-none relative !mb-1'>
                      <Link to='/' className='link w-full !text-left  !justify-start !px-3 transition text-[14px] '>smart tablet</Link>
                    </li>
                    <li className='list-none relative !mb-1'>
                      <Link to='/' className='link w-full !text-left  !justify-start !px-3 transition text-[14px] '>leather bag</Link>
                    </li>
                    <li className='list-none relative !mb-1'>
                      <Link to='/' className='link w-full !text-left  !justify-start !px-3 transition text-[14px] '>roling dimond</Link>
                    </li>
                  </ul>
                }

              </ul>
            )
            }
          </li> */}


           

        </ul>
      </div>
    
    </>
  )

}

export default CategoryCollapse