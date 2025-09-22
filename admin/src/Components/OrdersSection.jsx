import React, { useState } from 'react'

import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'; // For expanding rows
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp'; // For collapsing row
import { Collapse, Paper, IconButton, InputAdornment, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, FormControl, Select, MenuItem, Button } from '@mui/material';
import {  SearchIcon, Table } from 'lucide-react';
import DeleteIcon from '@mui/icons-material/Delete'; // For delete action





const OrdersSection = () => {
    const [searchQuery, setSearchQuery] = useState('');
  const [openOrder, setOpenOrder] = useState(null); // State to manage which order row is open

  // Sample order data
  const orders = [
    {
      id: '6887b583228bdb479bba3d66a',
      paymentId: 'CASH ON DELIVERY',
      name: 'Ayush Kumar Mishra',
      phone: '919827886636',
      address: 'Home\nAPJ Abdul Kalam Hall Of Residence\nBhubaneswar, Odisha - 751029 India\n919827886636',
      pincode: '751029',
      totalAmount: 2049,
      email: 'amish***',
      userId: '68851af0228db479bb9ee08a',
      orderStatus: 'Pending',
      date: '2025-07-28',
      products: [
        { productId: '68862fe9228bdb479bba7374', title: 'Polo Collar Pure Cotton T-shirt', image: 'https://placehold.co/40x40/E0F2F7/000000?text=T1', quantity: 1, price: '₹599.00' },
        { productId: '6887654228bdb479bba1f67a', title: 'Men Opaque Casual Shirt', image: 'https://placehold.co/40x40/E0F2F7/000000?text=S1', quantity: 1, price: '₹1,450.00' },
      ],
    },
    {
      id: '6887b21a228bdb479bba3d3ef',
      paymentId: 'pay_QyZJ75Uth4VsMe',
      name: 'Rinku Verma',
      phone: '919874656687',
      address: 'Home\nH No 222 Street No 6 Adarsh Mohalla\nnew Delhi India 919874656687',
      pincode: '110053',
      totalAmount: 2355,
      email: 'rinku***',
      userId: '6887ade8228db479bb3d11a',
      orderStatus: 'Confirm',
      date: '2025-07-28',
      products: [
        { productId: '6887654228bdb479bba1f67b', title: 'Women\'s Denim Jeans', image: 'https://placehold.co/40x40/E0F2F7/000000?text=J1', quantity: 2, price: '₹1,200.00' },
      ],
    },
    {
      id: '6887b583228bdb479bba3f86a',
      paymentId: 'CASH ON DELIVERY',
      name: 'Aryan Dhiman',
      phone: '919804434343',
      address: 'Office\nVpo ewrgew wefwef erwgeg Haridwar India',
      pincode: '13301',
      totalAmount: 990,
      email: 'aryan***',
      userId: '688f947228db479bb9af3ab',
      orderStatus: 'Confirm',
      date: '2025-07-28',
      products: [
        { productId: '6887654228bdb479bba1f67c', title: 'Smartwatch X200', image: 'https://placehold.co/40x40/E0F2F7/000000?text=W1', quantity: 1, price: '₹4,500.00' },
      ],
    },
    {
      id: '6887b232228db479bba346ca',
      paymentId: 'CASH ON DELIVERY',
      name: 'Devra',
      phone: '919874656687',
      address: 'weqcgqewc',
      pincode: '10890',
      totalAmount: 10890,
      email: 'devra***',
      userId: '68877b23228db479bba346ca',
      orderStatus: 'Confirm',
      date: '2025-07-28',
      products: [
        { productId: '6887654228bdb479bba1f67d', title: 'Bluetooth Headphones', image: 'https://placehold.co/40x40/E0F2F7/000000?text=H1', quantity: 1, price: '₹1,500.00' },
      ],
    },
   
  ];

  const handleToggleOrder = (orderId) => {
    setOpenOrder(openOrder === orderId ? null : orderId);
  };
  const handleStatusChange = (orderId, newStatus) => {
    // In a real application, you would update the order status in your backend
    console.log(`Order ${orderId} status changed to: ${newStatus}`);
    // For now, we'll just log it. If you had a state for orders, you'd update it here.
  };
  return (
<section className="bg-white shadow-md !p-6  !mt-8 rounded-lg">
      <div className="flex justify-between items-center !mb-6">
        <h3 className="text-2xl font-semibold text-gray-800">Recent Orders</h3>
        <TextField
        
          variant="outlined"
          size="small"
          placeholder="Search here..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
            sx: { borderRadius: '8px' },
          }}
        />
      </div>
      {/* table */}
<div className="max-h-[600px] overflow-x-auto w-full  rounded-lg  shadow-md">
  <table className=" w-full text-sm text-left text-gray-700">
    <thead className="bg-gray-100 text-xs uppercase sticky top-0 z-10">
      <tr>
        <th className="!px-4 !py-3"></th>
        <th className="!px-4 !py-3">ORDER ID</th>
        <th className="!px-4 !py-3">PAYMENT ID</th>
        <th className="!px-4 !py-3">NAME</th>
        <th className="!px-4 !py-3">PHONE NUMBER</th>
        <th className="!px-4 !py-3">ADDRESS</th>
        <th className="!px-4 !py-3">PINCODE</th>
        <th className="!px-4 !py-3">TOTAL AMOUNT</th>
        <th className="!px-4 !py-3">EMAIL</th>
        <th className="!px-4 !py-3">USER ID</th>
        <th className="!px-4 !py-3">ORDER STATUS</th>
        <th className="!px-4 !py-3">DATE</th>
        <th className="!px-4 !py-3">ACTION</th>
      </tr>
    </thead>
    <tbody className='w-full'>
      {orders.map((order) => (
         <React.Fragment key={order.id}>
          <tr key={order.id} className="border-b !w-[full] !h-[200px] ">
            <td className="!px-4 !py-2">
              <Button className='!rounded-full !text-black ' onClick={() => handleToggleOrder(order.id)}>
                {openOrder === order.id ? '▲' : '▼'}
              </Button>
            </td>
            <td className="!px-4 !py-3">{order.id}</td>
            <td className="!px-4 !py-3">{order.paymentId}</td>
            <td className="!px-4 !py-3">{order.name}</td>
            <td className="!px-4 !py-3">{order.phone}</td>
            <td className="!px-4  !py-3 whitespace-pre-wrap">{order.address}</td>
            <td className="!px-4 !py-3">{order.pincode}</td>
            <td className="!px-4 !py-3">{order.totalAmount}</td>
            <td className="!px-4 !py-3">{order.email}</td>
            <td>{order.userId}</td>
            <td>
              <FormControl variant="outlined" size="small" sx={{ minWidth: 120 }}>
                <Select
                  value={order.orderStatus}
                  onChange={(e) => handleStatusChange(order.id, e.target.value)}
                  displayEmpty
                  className='!m-5'
                >
                  <MenuItem value="Pending">Pending</MenuItem>
                  <MenuItem value="Confirm">Confirm</MenuItem>
                  <MenuItem value="Shipped">Shipped</MenuItem>
                  <MenuItem value="Delivered">Delivered</MenuItem>
                  <MenuItem value="Cancelled">Cancelled</MenuItem>
                </Select>
              </FormControl>
            </td>
            <td className=" ">{order.date} hello</td>
            <td>
              {/* <Button
               className="!px-2 !py-1 !bg-white "
                variant="contained"
                // color="none"
                // size="small"
                onClick={() => console.log(`Delete order ${order.id}`)}
              > */}
                <div className="del !px-2 !py-1 !bg-white"
                onClick={() => console.log(`Delete order ${order.id}`)}>
                <DeleteIcon className='text-[#ff0000e3]  '/>

                </div>
              {/* </Button> */}
            </td>
          </tr>

          {openOrder === order.id && (
            <tr className="border-b bg-gray-50">
              <td className="!px-4 !py-2" colSpan={13}>
                <div className="max-h-64 overflow-y-auto border border-gray-200 rounded">
                  <table className="min-w-full text-sm text-left text-gray-700">
                    <thead className="bg-gray-200 text-xs uppercase sticky top-0 z-10">
                      <tr>
                        <th className="!px-3 !py-2 w-1/5">PRODUCT ID</th>
                        <th className="!px-3 !py-2 w-2/5">PRODUCT TITLE</th>
                        <th className="!px-3 !py-2 w-1/5">IMAGE</th>
                        <th className="!px-3 !py-2 w-1/5">QUANTITY</th>
                        <th className="!px-3 !py-2 w-1/5">PRICE</th>
                      </tr>
                    </thead>
                    <tbody>
                      {order.products.map((product) => (
                        <tr key={product.productId} className="border-t">
                          <td className="!px-3 !py-2">{product.productId}</td>
                          <td className="!px-3 !py-2">{product.title}</td>
                          <td className="!px-3 !py-2">
                            <img
                              src={product.image}
                              alt={product.title}
                              className="w-10 h-10 rounded-full"
                            />
                          </td>
                          <td className="!px-3 !py-2">{product.quantity}</td>
                          <td className="!px-3 !py-2">{product.price}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </td>
            </tr>
          )}
         </React.Fragment> 
      ))}
    </tbody>
  </table>
</div>



     {/* <div className="overflow-x-auto rounded-lg shadow-md">
  <table className="min-w-full text-sm text-left text-gray-700">
    <thead className="bg-gray-100 text-xs uppercase">
      <tr>
        <th className="!px-4 !py-3"></th>
        <th className="!px-4 !py-3">ORDER ID</th>
        <th className="!px-4 !py-3">PAYMENT ID</th>
        <th className="!px-4 !py-3">NAME</th>
        <th className="!px-4 !py-3">PHONE NUMBER</th>
        <th className="!px-4 !py-3">ADDRESS</th>
        <th className="!px-4 !py-3">PINCODE</th>
        <th className="!px-4 !py-3">TOTAL AMOUNT</th>
        <th className="!px-4 !py-3">EMAIL</th>
        <th className="!px-4 !py-3">USER ID</th>
        <th className="!px-4 !py-3">ORDER STATUS</th>
        <th className="!px-4 !py-3">DATE</th>
        <th className="!px-4 !py-3">ACTION</th>
      </tr>
    </thead>
    <div className="max-h-64 overflow-y-auto ">
    <table className="min-w-full text-sm text-left text-gray-700">
    <tbody>
      {orders.map((order) => (
        <React.Fragment key={order.id}>
          <tr className="border-b">
            <td className="!px-4 !py-2">
              <button onClick={() => handleToggleOrder(order.id)}>
                {openOrder === order.id ? '▲' : '▼'}
              </button>
            </td>
            <td className="!px-4 !py-2">{order.id}</td>
            <td className="!px-4 !py-2">{order.paymentId}</td>
            <td className="!px-4 !py-2">{order.name}</td>
            <td className="!px-4 !py-2">{order.phone}</td>
            <td className="!px-4 !py-2 whitespace-pre-wrap">{order.address}</td>
            <td>{order.pincode}</td>
            <td>{order.totalAmount}</td>
            <td>{order.email}</td>
            <td>{order.userId}</td>
            <td>
                    <FormControl variant="outlined" size="small" sx={{ minWidth: 120 }}>
                      <Select
                        value={order.orderStatus}
                        onChange={(e) => handleStatusChange(order.id, e.target.value)}
                        displayEmpty
                        inputProps={{ 'aria-label': 'Without label' }}
                      >
                        <MenuItem value="Pending">Pending</MenuItem>
                        <MenuItem value="Confirm">Confirm</MenuItem>
                        <MenuItem value="Shipped">Shipped</MenuItem>
                        <MenuItem value="Delivered">Delivered</MenuItem>
                        <MenuItem value="Cancelled">Cancelled</MenuItem>
                      </Select>
                    </FormControl>
                  </td>
                  <td>{order.date}</td>
                  <td>
                    <Button
                      variant="contained"
                      color="error"
                      size="small"
                      sx={{ textTransform: 'none', borderRadius: '8px' }}
                      onClick={() => console.log(`Delete order ${order.id}`)} // Placeholder for delete action
                    >
                      DELETE
                    </Button>
                  </td>

          </tr>

          {openOrder === order.id && (
            <tr className="border-b bg-gray-50">
              <td className="!px-4 !py-2" colSpan={13}>
                <div className="!ml-4 overflow-y-scroll ">
                  <table className="min-w-full text-sm text-left text-gray-700 border border-gray-200">
                    <thead className="bg-gray-200 text-xs uppercase">
                      <tr>
                        <th className="!px-3 !py-2 w-1/5">PRODUCT ID</th>
                        <th className="!px-3 !py-2 w-2/5">PRODUCT TITLE</th>
                        <th className="!px-3 !py-2 w-1/5">IMAGE</th>
                        <th className="!px-3 !py-2 w-1/5">QUANTITY</th>
                        <th className="!px-3 !py-2 w-1/5">PRICE</th>
                      </tr>
                    </thead>
                    <div className="max-h-64 overflow-y-auto ">
                    <tbody>
                      {order.products.map((product) => (
                        <tr key={product.productId} className="border-t">
                          <td className="!px-3 !py-2">{product.productId}</td>
                          <td className="!px-3 !py-2">{product.title}</td>
                          <td className="!px-3 !py-2">
                            <img
                              src={product.image}
                              alt={product.title}
                              className="w-10 h-10 rounded-full"
                            />
                          </td>
                          <td className="!px-3 !py-2">{product.quantity}</td>
                          <td className="!px-3 !py-2">{product.price}</td>
                        </tr>
                      ))}
                    </tbody>
                    </div>
                  </table>
                </div>
              </td>
            </tr>
          )}
        </React.Fragment>
      ))}
    </tbody>
     </table>
  </div>
  </table>
</div> */}

    </section>


    
  )
}

export default OrdersSection




