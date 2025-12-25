import React from "react";
import { Divider, IconButton, Menu, MenuItem, Avatar } from "@mui/material";
import { MenuIcon } from "lucide-react";
import NotificationsIcon from "@mui/icons-material/Notifications";
import { useNavigate } from "react-router-dom";
import { getData } from "../utils/api";
import LogoutIcon from '@mui/icons-material/Logout';

const Header = ({ handleSidebarToggle, setIsAuthenticated, onUserProfile ,userData, className = ""}) => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const navigate = useNavigate();
   const email = localStorage.getItem("userEmail")
 const userName =  localStorage.getItem("userName")
const userImg = userData?.avatar
const logout = async ()=>{
  setAnchorEl(null);
  await getData(`/api/user/logout?token=${localStorage.getItem('accessToken')}`,{withCredentials: true}).then((res)=>{
    setIsAuthenticated(false);
    localStorage.removeItem("accessToken")
    localStorage.removeItem("refreshToken")
    navigate("/login")
  })
}

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
const handleAlert = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
    document.activeElement?.blur();
  };

  return (
    <header className={`flex justify-between items-center  bg-white shadow-md !p-4 rounded-lg !mb-8 ${className} `} >
      {/* Left Side */}
      <div className="flex items-center">
        <IconButton onClick={handleSidebarToggle} className="!mr-4">
          <MenuIcon />
        </IconButton>
        <h2 className="text-2xl font-semibold text-gray-800">Dashboard</h2>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-5 !space-x-4">
        {/* Notifications */}
        <div className="relative" 
        // onClick={handleAlert} 
        >
          <NotificationsIcon className="text-gray-600" />
          <span className="absolute top-0 right-0 inline-flex items-center justify-center
            !px-2 !py-1 text-xs font-bold leading-none text-red-100 transform 
            translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">
            4
          </span>
        </div>
 <Menu
          anchorEl={anchorEl}
          id="account-menu"
          open={open}
          onClose={handleClose}
          onClick={handleClose}
          disableAutoFocusItem
          disableRestoreFocus
          slotProps={{
            paper: {
              elevation: 0,
              sx: {
                overflow: "visible",
                filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.32))",
                mt: 1.5,
                "& .MuiAvatar-root": {
                  width: 32,
                  height: 32,
                  ml: -0.5,
                  mr: 1,
                },
                "&::before": {
                  content: '""',
                  display: "block",
                  position: "absolute",
                  top: 0,
                  right: 14,
                  width: 10,
                  height: 10,
                  bgcolor: "background.paper",
                  transform: "translateY(-50%) rotate(45deg)",
                  zIndex: 0,
                },
              },
            },
          }}
          transformOrigin={{ horizontal: "right", vertical: "top" }}
          anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        >
          {/* Profile Card */}
          <MenuItem className="!bg-white">
            <div className="user flex items-center gap-3">
              <div className="img w-10 h-10 rounded-full overflow-hidden">
                <img
                  src={userImg}
                  alt="userimage"
                />
              </div>
              <div className="info flex flex-col text-[12px] font-serif font-bold">
                <span>{userData?.name}</span>
                <span>{userData?.email} </span>
              </div>
            </div>
          </MenuItem>

          <Divider />

          {/* Nav Items */}
          <MenuItem
            onClick={() => {
              handleClose();
              navigate("/profile");  
            }}
          >
            <Avatar sx={{ mr: 1 }} /> Profile
          </MenuItem>

           
        </Menu>
        {/* User Avatar */}
        <div className="relative" onClick={handleClick}>
          <div className="img w-10 h-10 rounded-full overflow-hidden cursor-pointer">
            {
              userImg !== "" ?
              <img
              src={userImg}
              alt="userimage"
            />
            :
            <img
              src='userAvatar.jpg'
              alt="userimage"
            />
            }
            
          </div>
        </div>

        {/* Dropdown Menu */}
        <Menu
          anchorEl={anchorEl}
          id="account-menu"
          open={open}
          onClose={handleClose}
          onClick={handleClose}
          disableAutoFocusItem
          disableRestoreFocus
          slotProps={{
            paper: {
              elevation: 0,
              sx: {
                overflow: "visible",
                filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.32))",
                mt: 1.5,
                "& .MuiAvatar-root": {
                  width: 32,
                  height: 32,
                  ml: -0.5,
                  mr: 1,
                },
                "&::before": {
                  content: '""',
                  display: "block",
                  position: "absolute",
                  top: 0,
                  right: 14,
                  width: 10,
                  height: 10,
                  bgcolor: "background.paper",
                  transform: "translateY(-50%) rotate(45deg)",
                  zIndex: 0,
                },
              },
            },
          }}
          transformOrigin={{ horizontal: "right", vertical: "top" }}
          anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        >
          {/* Profile Card */}
          <MenuItem className="!bg-white">
            <div className="user flex items-center gap-3">
              <div className="img w-10 h-10 rounded-full overflow-hidden">
                <img
                  src={userImg}
                  alt="userimage"
                />
              </div>
              <div className="info flex flex-col text-[12px] font-serif font-bold">
                <span>{userData?.name}</span>
                <span>{userData?.email} </span>
              </div>
            </div>
          </MenuItem>

          <Divider />

          {/* Nav Items */}
          <MenuItem
            onClick={() => {
              handleClose();
              navigate("/profile"); // ✅ route to profile
            }}
          >
            <Avatar sx={{ mr: 1 }} /> Profile
          </MenuItem>

          <MenuItem
            onClick={() => {
              handleClose();
              logout()
            }}
          >
            <LogoutIcon className="text-[#ec2d2d]" sx={{ mr: 1 }}  />
            {/* <Avatar sx={{ mr: 1 }} /> */}
             LogOut
          </MenuItem>
        </Menu>
      </div>
    </header>
  );
};

export default Header;
