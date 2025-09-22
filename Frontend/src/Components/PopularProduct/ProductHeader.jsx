import React from 'react'
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import './PopularProduct.css'
const ProductHeader = () => {
const currentYear = new Date().getFullYear();
const currentMonthName = new Date().toLocaleDateString('en-US', { month: 'long' });

// material tabs
 const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };


  return (
    <>
    <div className="container  ">
        <div className="flex items-center justify-between">
            <div className="leftSec  text-[#000000b4]">
           <h2 className='text-[22px] font-[600] ' >Popular Product</h2>
           <p className='text-[16px] font-[400] '>Do not miss the current offers until the end of {currentMonthName}.</p>
            </div>
            <div className="rightSec">
        <Box sx={{ maxWidth: { xs: 320, sm: 800 }, bgcolor: 'background.paper' }}>
      <Tabs
        value={value}
        onChange={handleChange}
        variant="scrollable"
        scrollButtons="auto"
        aria-label="scrollable auto tabs example"
      >
        <Tab label="Fashion" />
        <Tab label="Electronics" />
        <Tab label="Bags" />
        <Tab label="Footwear" />
        <Tab label="Groceries" />
        <Tab label="Beauty" />
        <Tab label="Wellnes" />
        <Tab label="Jewellery" />
        <Tab label="Item Two" />
        <Tab label="Item Three" />
        <Tab label="Item Four" />
        <Tab label="Item Five" />
        <Tab label="Item Six" />
        <Tab label="Item Seven" />
        
      </Tabs>
    </Box>
            </div>
        </div>
    </div>
    </>
  )
}

export default ProductHeader