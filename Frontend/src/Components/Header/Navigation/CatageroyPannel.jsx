import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import Divider from '@mui/material/Divider';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import { IoClose } from "react-icons/io5";
import '../Navigation/style.css'
import CategoryCollapse from '../../CategoryCollapse/CategoryCollapse';
const CatageroyPannel = ({ open, setOpen }) => {

  

  const toggleDrawer = (newOpen) => () => {
    setOpen(newOpen);
  };

  
  const DrawerList = (
    <Box sx={{ width: 250 }} role="presentation" >
      <h3 className='!my-1 p-3 text-[20px] font-[700] flex justify-between items-center '>Shop by Catagory <IoClose className=' text-[25px] cursor-pointer ' onClick={toggleDrawer(false)} /> </h3>
      <CategoryCollapse toggleDrawer={toggleDrawer} />
      
    </Box>
  );

  return (
    <>
      <div className='drawer'>

        <Drawer open={open} onClose={toggleDrawer(false)}>
          {DrawerList}
        </Drawer>
      </div>
    </>
  );
};

export default CatageroyPannel;
