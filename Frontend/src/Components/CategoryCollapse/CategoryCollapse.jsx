import React , { useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '@mui/material/Button';
import { FiMinusSquare } from "react-icons/fi";
import { FaRegSquarePlus } from "react-icons/fa6";


const CategoryCollapse = () => {
 const [submenuindex, setSubmenuindex] = useState(null);
  const [innersubmenuindex, setInnersubmenuindex] = useState(null);


     const toggleDrawer = (newOpen) => () => {
    setOpen(newOpen);
  };
   const openSubmenu = (index) => {
    if (submenuindex === index) {
      setSubmenuindex(null)
    } else (
      setSubmenuindex(index)

    )
  };
  const openInnerSubmenu = (index) => {
    if (innersubmenuindex === index) {
      setInnersubmenuindex(null)
    } else (
      setInnersubmenuindex(index)

    )
  }
  return (
    <>
     <div className="scroll">
        <ul className='w-full'>
          {/* 0 index menu */}
          <li className='list-none flex items-center relative top-[10px] flex-col '>
            <Link to='/' className='w-full' onClick={() => { openSubmenu(0) }} > <Button className='w-full !text-left !text-[black] !justify-start !px-3 '>Fashion</Button></Link>
            {
              submenuindex === 0 ?
                <FiMinusSquare onClick={() => { openSubmenu(0) }} className='absolute !top-[10px] right-[15px] cursor-pointer ' />
                :
                <FaRegSquarePlus onClick={() => { openSubmenu(0) }} className='absolute !top-[10px] right-[15px] cursor-pointer ' />
            }


            {submenuindex === 0 && (
              <ul className='submenue w-full !pl-2 '>
                <li className='list-none relative mb-1 '>
                  <Link to='/' className='w-full' onClick={() => { openInnerSubmenu(0) }} > <Button className='w-full !text-left !text-[black] !justify-start !px-3 '>appreal</Button></Link>
                  {
                    innersubmenuindex === 0 ?
                      <FiMinusSquare onClick={() => { openInnerSubmenu(0) }} className='absolute !top-[10px] right-[15px] cursor-pointer ' />
                      :
                      <FaRegSquarePlus onClick={() => { openInnerSubmenu(0) }} className='absolute !top-[10px] right-[15px] cursor-pointer ' />
                  }



                </li>
                {
                  innersubmenuindex === 0 &&
                  <ul className=' w-full !pl-3 '>
                    <li className='list-none relative !mb-1 '>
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

          {/* 1 index menu */}
           <li className='list-none flex items-center relative top-[10px] flex-col '>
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

          {/* 2 index menu */}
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
          {/* 3 index menu */}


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
          {/* 4 index menu */}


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
          </li>


           

        </ul>
      </div>
    
    </>
  )
}

export default CategoryCollapse