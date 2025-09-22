import React, { useContext, useState } from 'react';
import AddAddress from './AddAddress';
import { IoClose } from "react-icons/io5";
import Drawer from '@mui/material/Drawer';
// Main App component
const index = () => {
   const [openAddressPannel, setOpenAddressPannel] = useState(false)
  // State to manage if an address is added (for demonstration purposes)
  const [hasAddress, setHasAddress] = useState(false);

  // Function to simulate adding an address
  const handleAddAddress = () => {
    
    setHasAddress(true); // In a real app, this would involve a form or navigation
    // You could add a temporary message here to confirm the action
  };
  const toggleAddressPannel = (newOpen) => () => {
    setOpenAddressPannel(newOpen);
  };

  return (
    <>
<div className=" min-h-screen bg-gray-100  flex  items-center justify-center !p-4 font-sans"> 
  <div className=" shadow-lg rounded-xl flex   flex-col lg:flex-row w-full  overflow-hidden">
   {/* Left Section: Select Delivery Address */}
   <div className="flex-1 bg-white !p-8 lg:!p-12 border-b lg:border-b-0 lg:border-r border-gray-200"> 
     <h2 className="text-2xl font-semibold text-gray-800 !mb-8">Select Delivery Address</h2> 

      {!openAddressPannel ? (
        <div className="flex flex-col items-center justify-center h-full text-center !py-10">
          {/* Address Icon (using inline SVG for simplicity) */}
          <div className="relative w-32 h-32 !mb-4"> 
             <img src="https://ecommerce-frontend-view.netlify.app/map.png" alt="" />
          </div>
        <p className="text-xl text-gray-700 font-medium !mb-2">No Addresses found in your account!</p> 
        <p className="text-gray-500 !mb-6">Add a delivery address.</p> 
          <button
            onClick={()=>{setOpenAddressPannel(true)}}
            className="bg-red-500 hover:bg-red-600 text-white font-bold !py-3 !px-8 rounded-lg shadow-md transition duration-300 ease-in-out transform hover:scale-105"
             >
             ADD ADDRESS
           </button>
       </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center py-10">
                <p className="text-xl text-green-600 font-medium !mb-4">Address added successfully!</p> 
                <p className="text-gray-600">You can now proceed with your order.</p>
                {/* In a real app, you'd show the actual address here */}
              </div>
            )}
          </div>

          {/* Right Section: Your Order */}
          <div className="flex-1  !p-6 lg:!p-10 bg-gray-50"> 
            <h2 className="text-2xl font-semibold text-gray-800 !mb-6">Your Order</h2> 

            {/* Product Details */}
            <div className="flex flex-col gap-5 h-[250px]  overflow-y-scroll  justify-between border-b border-gray-200 !pb-4 !mb-4 !pe-10 "> 
              <div className="flex items-center justify-between ">
                <img
                  src="https://serviceapi.spicezgold.com/download/1742462729828_zoom_0-1673275594.webp" // Placeholder image URL
                  alt="Product"
                  className="w-20 h-20 rounded-lg !mr-4 " 
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://placehold.co/80x80/E0F2F7/2C5282?text=Image+Error";
                  }}
                />
                <div>
                  <p className="font-medium text-gray-800">Men Pure Cotton Stri...</p>
                  <p className="text-sm text-gray-500">Qty: 1</p>
                </div>
                <p className="font-medium text-gray-800">$17000</p>
                
              </div>
               <div className="flex items-center justify-between ">
                <img
                  src="https://serviceapi.spicezgold.com/download/1742462729828_zoom_0-1673275594.webp" // Placeholder image URL
                  alt="Product"
                  className="w-20 h-20 rounded-lg !mr-4 " 
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://placehold.co/80x80/E0F2F7/2C5282?text=Image+Error";
                  }}
                />
                <div>
                  <p className="font-medium text-gray-800">Men Pure Cotton Stri...</p>
                  <p className="text-sm text-gray-500">Qty: 1</p>
                </div>
                <p className="font-medium text-gray-800">$17000</p>
                
              </div>
               <div className="flex items-center justify-between ">
                <img
                  src="https://serviceapi.spicezgold.com/download/1742462729828_zoom_0-1673275594.webp" // Placeholder image URL
                  alt="Product"
                  className="w-20 h-20 rounded-lg !mr-4 " 
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://placehold.co/80x80/E0F2F7/2C5282?text=Image+Error";
                  }}
                />
                <div>
                  <p className="font-medium text-gray-800">Men Pure Cotton Stri...</p>
                  <p className="text-sm text-gray-500">Qty: 1</p>
                </div>
                <p className="font-medium text-gray-800">$17000</p>
                
              </div>
               <div className="flex items-center justify-between ">
                <img
                  src="https://serviceapi.spicezgold.com/download/1742462729828_zoom_0-1673275594.webp" // Placeholder image URL
                  alt="Product"
                  className="w-20 h-20 rounded-lg !mr-4 " 
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://placehold.co/80x80/E0F2F7/2C5282?text=Image+Error";
                  }}
                />
                <div>
                  <p className="font-medium text-gray-800">Men Pure Cotton Stri...</p>
                  <p className="text-sm text-gray-500">Qty: 1</p>
                </div>
                <p className="font-medium text-gray-800">$17000</p>
                
              </div>
               <div className="flex items-center justify-between ">
                <img
                  src="https://serviceapi.spicezgold.com/download/1742462729828_zoom_0-1673275594.webp" // Placeholder image URL
                  alt="Product"
                  className="w-20 h-20 rounded-lg !mr-4 " 
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://placehold.co/80x80/E0F2F7/2C5282?text=Image+Error";
                  }}
                />
                <div>
                  <p className="font-medium text-gray-800">Men Pure Cotton Stri...</p>
                  <p className="text-sm text-gray-500">Qty: 1</p>
                </div>
                <p className="font-medium text-gray-800">$17000</p>
                
              </div>
             
            </div>
              <div className="totalPayment flex items-end justify-end ">
              <span className="font-semibold text-gray-800 text-[20px]  "> Total : <span>$1,999.00</span> </span>

              </div>
            {/* Payment Buttons */}
            <div className="!space-y-4 !mt-8"> 
              <button className="w-full bg-red-500 hover:bg-red-600 text-white font-bold !py-3 !px-4 rounded-lg shadow-md transition duration-300 ease-in-out flex items-center justify-center transform hover:scale-105">
                {/* <svg
                  className="w-5 h-5 !mr-2" 
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg> */}
                CHECKOUT
              </button>

              <button className="w-full bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-bold !py-3 !px-4 rounded-lg
               shadow-md transition duration-300 ease-in-out flex items-center justify-center transform hover:scale-102">
                {/* Corrected and simplified PayPal icon SVG */}
                {/* <svg
                  className="w-6 h-6 !mr-2" 
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M7.6 2.5h2.4C12.3 2.5 14 3.9 14 6.2c0 1.6-.8 2.8-2.3 3.5-.9.4-1.6.7-2.1.8-.5.1-.9.2-1.2.2H7.6V2.5zm1.5 13.9c-1.3 0-2.3-.5-2.8-1.5-.5-1-.5-2.2 0-3.2.5-1 1.5-1.5 2.8-1.5h.3c1.3 0 2.3.5 2.8 1.5.5 1 .5 2.2 0 3.2-.5 1-1.5 1.5-2.8 1.5h-.3zm12.3-7.2c-.1-.5-.3-.9-.6-1.3-.3-.4-.7-.7-1.1-.9-.4-.2-.9-.3-1.4-.3h-3.3c-.4 0-.7.1-1.1.3-.3.2-.6.4-.8.7-.2.3-.3.6-.3.9-.1.3-.1.6 0 .9.1.3.2.6.4.8.2.3.5.5.8.7.3.2.7.3 1.1.3h3.3c.5 0 .9-.1 1.4-.3.4-.2.8-.5 1.1-.9.3-.4.5-.8.6-1.3.1-.5.1-1 0-1.5zM12 0H1.9C.8 0 0 .8 0 1.9v16.2c0 1.1.8 1.9 1.9 1.9h20.2c1.1 0 1.9-.8 1.9-1.9V1.9C24 .8 23.2 0 22.1 0H12z" />
                </svg> */}
                PAY WITH PAYPAL
              </button>
            </div>
          </div>
        </div>
      </div>

<Drawer
            open={openAddressPannel} 
           onClose={toggleAddressPannel(false)}
            anchor='right'
            className='cartPannel'
            >
              <div className="  w-[500px] flex flex-col    ">
    
     <div className="flex items-center justify-between  !py-3 !px-4 gap-3] 
                border-b border-[#0000003d] overflow-hidden ">
                <h1 className=' text-[18px] font-[500] '>Add Address  </h1>
                 <IoClose className=' text-[25px] font-bold cursor-pointer '  onClick={toggleAddressPannel(false)} />
                </div>
    
                <AddAddress/>
             
              </div>
               
           
          </Drawer> 

    </>

  );
};



 

export default index;