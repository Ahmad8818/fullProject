import React, { useContext, useState } from 'react';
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
import { Button } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { myContext } from '../../../App';
import { getData } from '../../../utils/api';
const CatageroyPannel = ({ open, setOpen }) => {
const context = useContext(myContext)
const [anchorEl, setAnchorEl] = React.useState(null);
 const navigate = useNavigate()

  const toggleDrawer = (newOpen) => () => {
    setOpen(newOpen);
  };
  //todo:test
  const logout = async () => {
  setAnchorEl(null);

  try {
    const token = localStorage.getItem("accessToken");
    await getData(`/api/user/logout?token=${token}`, { withCredentials: true });

    context.setIsLogin(false);
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    context.setUserData([]);
    context.setCartData([]);
    context?.setMyList([]);
    navigate("/");
  } catch (error) {
    console.error("Logout error:", error);
    context?.alertBox("error", "Failed to logout. Please try again.");
  }
};

//  const logout = ()=>{
//     setAnchorEl(null);
//     getData(`/api/user/logout?token=${localStorage.getItem('accessToken')}`,{withCredentials: true}).then((res)=>{
//       context.setIsLogin(false);
//       localStorage.removeItem("accessToken")
//       localStorage.removeItem("refreshToken")
//       context.setUserData([])
//       context.setCartData([])
//       context?.setMyList([])
      
//       navigate("/")
//     })
//   }
  
  const DrawerList = (
    <Box sx={{ width: 250 }} role="presentation" >
      <h3 className='!my-1 p-3 text-[20px] font-[700] flex justify-between items-center '>Shop by Catagory <IoClose className=' text-[25px] cursor-pointer ' onClick={toggleDrawer(false)} /> </h3>
      
      <CategoryCollapse toggleDrawer={toggleDrawer} />

{
  context?.windowWidth < 992 && context?.isLogin === false ?
 <div className='w-55     !m-5 !mt-5 flex item-center justify-center '>
     <Link className='w-full' to='/login'>
     <Button 
      onClick={toggleDrawer(false)}
       className="!bg-red-500 !text-white rounded-xl !p-3  font-semibold w-full text-lg !mt-8
                   transition-all duration-300 ease-in-out shadow-lg shadow-red-500/30 
                   active:translate-y-0 active:shadow-md flex gap-3 items-center justify-center"
      >Login</Button>
     </Link>
      </div>
      :
      <div 
      onClick={toggleDrawer(false)}
      className='w-55   !m-5 !mt-5 flex item-center justify-center '>
     <Button 
       onClick={logout}
       className="!bg-red-500 !text-white rounded-xl !p-3  font-semibold w-full text-lg !mt-8
                   transition-all duration-300 ease-in-out shadow-lg shadow-red-500/30 
                   active:translate-y-0 active:shadow-md flex gap-3 items-center justify-center"
      >Logout</Button>
      </div>
}

     
      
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
