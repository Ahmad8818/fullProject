import React, { useContext, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import logo1 from '../../assets/Images/logo.jpg'
import Search from '../Search/search.jsx'
import Badge from '@mui/material/Badge';
import { styled } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import { IoCart, IoCartOutline } from "react-icons/io5";
import { LuGitCompareArrows } from "react-icons/lu";
import { FaRegHeart } from "react-icons/fa";
import Tooltip from '@mui/material/Tooltip';
import { FaRegUser } from "react-icons/fa";
import { PiTeaBagLight } from "react-icons/pi";
import { CiLogout } from "react-icons/ci";
import { CiLocationOn } from "react-icons/ci";
import { myContext } from '../../App.jsx'
import { Button } from '@mui/material';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Divider from '@mui/material/Divider';
import { getData } from '../../utils/api.js';
import { HiOutlineMenu } from 'react-icons/hi';
import CatageroyPannel from './Navigation/CatageroyPannel.jsx';

const StyledBadge = styled(Badge)(({ theme }) => ({
  '& .MuiBadge-badge': {
    right: -3,
    top: 5,
    border: `2px solid ${(theme.vars ?? theme).palette.background.paper}`,
    padding: '0 4px',
    backgroundColor: '#ff5252',
  },
}));
const Nav = () => {
const navigate = useNavigate()
 const [anchorEl, setAnchorEl] = React.useState(null);
 const [openCart, setOpenCart] = useState(false);
 const [logo, setLogo] = useState("");

 const context = useContext(myContext)
 const userImg = context?.userData?.avatar
 const email = localStorage.getItem("userEmail")
 const userName =  localStorage.getItem("userName")
 const open = Boolean(anchorEl);

 const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  
  const opencatPan = ()=>{
    setOpenCart(true);
}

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

// const logout = ()=>{
//   setAnchorEl(null);
//   getData(`/api/user/logout?token=${localStorage.getItem('accessToken')}`,{withCredentials: true}).then((res)=>{
//     context.setIsLogin(false);
//     localStorage.removeItem("accessToken")
//     localStorage.removeItem("refreshToken")
//     context.setUserData([])
//     context.setCartData([])
//     context?.setMyList([])
//     navigate("/")
//   })
// }
const handleLogo = async () => {
  try {
    const res = await getData(`/api/logo/`)
    setLogo(res?.data?.[0]?.images?.[0])

  } catch (error) {
    console.error("Logout error:", error);
    context?.alertBox("error", "Failed to logo. Please try again.");
  }
}
useEffect(()=>{
  handleLogo()
},[])
return (
  <>   
  <header  >
    {/* Topbar */}
  <div className=" bg-[#FDFDFD] top-strip border-t-1 border-b-2 border-gray-100 py-2">
    <div className="container">
       <div className="flex items-center justify-between h-[2.5rem]  ">
         <div className="col1 w-[50%] hidden lg:block ">
            <p className='text-[14px]  '  >Get up to 50% off new season styles limited time bumper offer </p>
          </div>

       <div className='col2 flex items-center justify-betwee w-full lg:w-[50%] lg:justify-end ' >
        <ul className='flex items-center gap-3 w-full justify-between lg:w-[200px]'>
          <li>
             <Link to='/' className='link text-[11px] lg:text-[14px] font-[300] transition'>Help Center</Link>
          </li>
          {
            context?.isLogin === true &&
            (
              <li>
            <Link to='/order' className='link text-[11px] lg:text-[14px] font-[300] transition'>Order Tracking</Link>
          </li>
            )
          }
          
        </ul>
      </div>
    </div>
  </div>
</div>
  {/* Navbar */}
<div className="  bg-[#FDFDFD] header py-1 lg:py-4  border-b-2 border-gray-100 ">
  <div className="container flex items-center justify-between h-[4rem] ">
    {
      context?.windowWidth < 992 && 
      <Button 
      onClick={opencatPan}
      className='!w-[35px] !min-w-[35px] h-[35px] !rounded-full !text-gray-800  '>
    <HiOutlineMenu className='!text-[20px] md:!text-[15px]'/>

      </Button>


    }
    <div className="col1  w-[40%] lg:w-[30%]"><Link to='/'>
    { logo ?
     (<img
      className='h-15 w-60 object-cover bg-white'
      src={logo} alt="logo"/>)
       :
     
     (  <img src={logo1} alt="logo1"/>) }
    </Link></div>
    <div className={`col2  fixed z-50 bg-white top-0 left-0 w-full h-full lg:w-[35%] lg:static !p-2
     lg:p-0 ${context?.windowWidth > 992 && '!block' } ${context?.openSearchPannel === true ? 'block' : 'hidden' }  `}>
      <Search />
      </div>
      <div className="col3 w-[10%] lg:w-[35%] flex items-center ">
       <ul className='flex items-center gap-0 lg:gap-3 justify-end w-full'>
       {
          context?.isLogin === false
      ? 
      ( 
        <>
        {
      context?.windowWidth > 992 && 
      <li className='list-none '>
            <Link to='/login' className='link transition text-[15px] font-[500] ' >Login</Link> |
            <Link to='/register' className='link transition text-[15px] font-[500] ' >Register</Link>
          </li>
      }
        </>
        
           )
        :
        ( 
          
          <> 
            {
              context?.windowWidth > 992 && 
              <li>
          <Button className="myAccountWrap flex items-center gap-3 !text-[#000000a4] cursor-pointer  "
           onClick={handleClick}>
            <>
           <Link className='!w-[40px] !h-[40px] !min-w-[40px] !rounded-full !bg-[#f1f1f1]    '>
            {
              !userImg  
              ?
             <img className='!w-[40px] !h-[40px] !min-w-[40px] !rounded-full !bg-[#f1f1f1] ' src={"/userAvatar.jpg"} alt="profile" />

             :
             <img className='!w-[40px] !h-[40px] !min-w-[40px] !rounded-full !bg-[#f1f1f1] ' src={userImg} alt="profile" />

            }

           </Link>
             
              </>
           {/* <Button className='!w-[40px] !h-[40px] !min-w-[40px] !rounded-full !bg-[#f1f1f1]    '>

             <FaRegUser className=' text-[16px] !text-[rgba(0,0,0,0.5)] ' />
           </Button> */}
           {
            context?.windowWidth > 992 &&
            <div className="info flex flex-col items-start justify-start capitalize  ">
            <h4 className=' text-[13px] font-[600] leading-3   '> {context?.userData?.name} </h4>
            <span className='text-[12px] font-[400]    ' >{context?.userData?.email}</span>
           
          </div>

           }
          
          </Button>

             <Menu
             
        anchorEl={anchorEl}
        id="account-menu"
        open={open}
        onClose={handleClose}
        onClick={handleClose}
        slotProps={{
          paper: {
            elevation: 0,
            sx: {
              overflow: 'visible',
              filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
              mt: 1.5,
              '& .MuiAvatar-root': {
                width: 32,
                height: 32,
                ml: -0.5,
                mr: 1,
              },
              '&::before': {
                content: '""',
                display: 'block',
                position: 'absolute',
                top: 0,
                right: 14,
                width: 10,
                height: 10,
                bgcolor: 'background.paper',
                transform: 'translateY(-50%) rotate(45deg)',
                zIndex: 0,
              },
            },
          },
        }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        <Link to="/profile">   
        <MenuItem onClick={handleClose} className='flex gap-2'>
          <FaRegUser /> My Account
        </MenuItem>
        </Link>
        <Link to="/myList">   
        <MenuItem onClick={handleClose} className='flex gap-2'>
          <FaRegUser /> My List
        </MenuItem>
        </Link>
         {/* <Link to="/address"> 
        <MenuItem onClick={handleClose}  className='flex gap-2'>
          <CiLocationOn /> Address
        </MenuItem>
        </Link>
         <Link to="/profile"> 
        <MenuItem onClick={handleClose }  className='flex gap-2'>
          <PiTeaBagLight /> Order
        </MenuItem>
        </Link> */}
        <Link to=""> 
        <MenuItem onClick={logout}  className='flex gap-2'>
          <CiLogout /> Logout
        </MenuItem>
        </Link>
        <Divider />
        
      </Menu>
      </li>
              
          }
          
          </>
                 
               
                )   
                }
             {
              context?.windowWidth > 992 && 
              <>
                <li>
                {/* <Tooltip title="Compare" arrow
                 slotProps={{
                  popper: {
                    modifiers: [
                      {
                        name: 'offset',
                        options: {
                          offset: [0, -10],
                        },
                      },
                    ],
                  },
                }} >
                  <IconButton aria-label="cart" >
                    <StyledBadge badgeContent={4} color="secondary" className='carticon'>
                      < LuGitCompareArrows  />
                    </StyledBadge>
                  </IconButton>
                </Tooltip> */}

              </li>
              <li>
                <Tooltip title="Whishlist" arrow slotProps={{
                  popper: {
                    modifiers: [
                      {
                        name: 'offset',
                        options: {
                          offset: [0, -10],
                        },
                      },
                    ],
                  },
                }}>
                  <IconButton aria-label="cart">
                    <StyledBadge badgeContent={context?.myList?.length} color="secondary" className='carticon'>
                      <  FaRegHeart onClick={()=>navigate('/myList')} />
                    </StyledBadge>
                  </IconButton>
                </Tooltip>

              </li>
              </>

             }
            
              <li>
                <Tooltip title="Cart" arrow slotProps={{
                  popper: {
                    modifiers: [
                      {
                        name: 'offset',
                        options: {
                          offset: [0, -10],
                        },
                      },
                    ],
                  },
                }}>
                  <IconButton aria-label="cart" 
                   onClick={()=>{context?.setOpenCartPannel(true) }}
                   >
                    <StyledBadge badgeContent={context?.cartData.length} color="secondary" className='carticon'>
                      < IoCartOutline />
                    </StyledBadge>
                  </IconButton>
                </Tooltip>

              </li>

            </ul>
          </div>
        </div>
      </div>
      {/* <Navigation/> */}
    </header>

    <CatageroyPannel open={openCart} setOpen={setOpenCart} />

 </>
  )
}

export default Nav