import React from 'react'
import { Divider, IconButton,Button } from '@mui/material'
import { MenuIcon } from 'lucide-react'
import NotificationsIcon from '@mui/icons-material/Notifications';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Avatar from '@mui/material/Avatar';

const Header = ({ handleSidebarToggle , onMenuClick ,onUserProfile}) => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };``
 const handleClose = () => {
  setAnchorEl(null);
  document.activeElement?.blur();
};


  return (
    <header className="flex justify-between items-center bg-white shadow-md !p-4 rounded-lg !mb-8 ">
      <div className="flex items-center">
        <IconButton onClick={handleSidebarToggle} className="!mr-4">
          <MenuIcon />
        </IconButton>
        <h2 className="text-2xl font-semibold text-gray-800">Dashboard</h2>
      </div>
      <div className="flex items-center gap-5 !space-x-4">
     

        <div className="relative">
          <NotificationsIcon className="text-gray-600" />
          <span className="absolute top-0 right-0 inline-flex items-center justify-center
           !px-2 !py-1 text-xs font-bold leading-none text-red-100 transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">
            4
          </span>
        </div>
        <div className="relative  " onClick={handleClick} >
          <div className="img w-10 h-10 rounded-full overflow-hidden">
          <img src="https://img.kwcdn.com/product/open/5df83b1a6d794107a32eee222ae97cbf-goods.jpeg?imageView2/2/w/1300/q/90/format/webp" alt="userimage" />

          </div>
          
        </div>
         <Menu
        anchorEl={anchorEl}
        id="account-menu"
        open={open}
        onClose={handleClose}
        onClick={handleClose}
        disableAutoFocusItem
        disableRestoreFocus // ✅ REQUIRED!
        TransitionComponent={undefined}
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
        <MenuItem onClick={handleClose} className='!bg-white'>
         <div className="user flex flex-wrap  gap-0 items-center ">
          <div className="img w-10 h-10 rounded-full overflow-hidden">
          <img src="https://img.kwcdn.com/product/open/5df83b1a6d794107a32eee222ae97cbf-goods.jpeg?imageView2/2/w/1300/q/90/format/webp" alt="userimage" />
          </div>
          <div className="info  flex flex-col items-start !px-4 text-[12px] font-bold ">
            <span>m</span>
            <span>ahmad8818510@gmail.com</span>
          </div>
         </div>
        </MenuItem>
        <Divider/>
        <MenuItem onClick={()=>{
           handleClose();

           if (typeof onUserProfile === 'function') {
    onUserProfile();
  }
            }}>
        
         <Avatar sx={{ mr: 1 }} />
           Profile
        

        </MenuItem>
        <MenuItem onClick={handleClose}>
           <Avatar sx={{ mr: 1 }} /> My account
        </MenuItem>
       
      </Menu>
      </div>
    </header>
  )
}

export default Header










