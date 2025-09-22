import React from 'react'
import '../Search/style.css'
import Button from '@mui/material/Button'
import {IoSearch} from 'react-icons/io5'
const search = () => {
  return (
    <div className='searchBox bg-[#e5e5e5]   w-[100%] h-[50px] rounded-[5px] relative p-2 '>
        <input type="text"  placeholder='search for Products' className='w-full  h-[50px] focus:outline-none bg-inherit p-2 ' />
    
    <Button className=' !text-black !absolute top-[8px] right-[5px] z-50 !w-[37px] !min-w-[37px] h-[37px] !rounded-full  '>< IoSearch className='text-black text-[22px]'/></Button>
    </div> 
  )
}

export default search