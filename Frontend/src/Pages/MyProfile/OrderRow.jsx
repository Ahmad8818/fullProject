import React, { useState } from 'react';
import { IoIosArrowUp } from "react-icons/io";
import { IoIosArrowDown } from "react-icons/io";

// Define the OrderRow component to handle individual order data and state
const OrderRow = ({ order, mockProducts }) => {
  // Local state for this specific order row
  const [isDetailsVisible, setIsDetailsVisible] = useState(false); // Start closed by default

  const toggleDetails = () => {
    setIsDetailsVisible(!isDetailsVisible);
  };

  return (
    <>
      {/* --- 1. Combined Order Summary Data Row --- */}
      {/* The main row is a Flex container with fixed widths for scroll alignment */}
      <div className="flex items-center text-sm border-b !py-3">
        {/* Toggle Button & Order ID */}
        <div
          className="flex items-center min-w-[200px] text-red-600 font-medium cursor-pointer !pr-2"
          onClick={toggleDetails}
        >
          <button
            className="!mr-2 text-xl transition-transform duration-300 transform"
            aria-expanded={isDetailsVisible}
          >
            {isDetailsVisible ? <IoIosArrowUp /> : <IoIosArrowDown />} {/* Toggle Arrow */}
          </button>
          {/* Using actual data here */}
          <span className="truncate">{order._id}</span>
        </div>

        {/* Other Data Fields */}
        <div className="min-w-[150px] !pr-2 whitespace-nowrap">{order._id || "Cash On Delivery"}</div>
        <div className="min-w-[100px] !pr-2">{order.userId?.name || 'N/A'}</div>
        <div className="min-w-[150px] !pr-2">{order.userId?.mobile || 'N/A'}</div>
        <div className="flex flex-col min-w-[250px] !pr-2">
          <span className="bg-gray-200 text-xs !px-2 !py-0.5 rounded-sm self-start !mb-1">
            {order.delivery_address?.addressType || 'N/A'}
          </span>
          <span className="text-gray-600 text-xs truncate">
            {order.delivery_address?.address_line?.substr(0,35) || 'N/A'}
          </span>
          <span className="text-gray-600 text-xs truncate">
            {order.delivery_address?.landMark?.substr(0,35) || 'N/A'}
          </span>
          <span className="text-gray-600 text-xs truncate">
            {order.delivery_address?.city?.substr(0,35) || 'N/A'},
            {order.delivery_address?.country?.substr(0,35) || 'N/A'}
          </span>

        </div>
        <div className="min-w-[100px] !pr-2">{order.delivery_address?.pincode || 'N/A'}</div>
        <div className="min-w-[120px] !pr-2 font-medium">{order.totalAmt || '₹0.00'}</div>
        <div className="min-w-[250px] !pr-2 text-red-600 truncate">{order.userId?.email || 'N/A'}</div>
        <div className="min-w-[300px] !pr-2 text-red-600 truncate">{order.userId?._id || 'N/A'}</div>
        <div className="min-w-[120px] !pr-2">
          <span className={`text-white text-xs font-semibold !px-3 !py-1 rounded-sm ${order.orderStatus === 'Confirm' ? 'bg-green-500' : 'bg-yellow-500'}`}>
            {order.orderStatus || 'Pending'}
          </span>
        </div>
        <div className="min-w-[100px] !pr-2">{new Date(order.createdAt).toLocaleDateString() || 'N/A'}</div> {/* Use actual date field */}
      </div>

      {/* --- 2. Product Details Section (Toggled) --- */}
      {/* This section now ONLY toggles based on isDetailsVisible state of this row */}
      <div
        className={`transition-all duration-500 ease-in-out overflow-hidden ${isDetailsVisible ? 'max-h-screen !pt-2' : 'max-h-0'}`}
      >
          {/* Product Details Header - Note: This should ideally be outside the map loop if you only have one order list, but we keep it here to scroll with the data */}
          <div className="grid grid-cols-10 text-xs uppercase font-medium text-gray-500 !mb-2 border-b !pb-1">
            <div className="col-span-3 min-w-[200px]">Product ID</div>
            <div className="col-span-3 min-w-[300px]">Product Title</div>
            <div className="min-w-[80px]">Image</div>
            <div className="min-w-[80px]">Quantity</div>
            <div className="min-w-[100px]">Price</div>
            <div className="min-w-[100px]">Sub Total</div>
          </div>

          {/* List of Products - Using the ACTUAL products from the 'order' prop */}
          {order.products.map((product, pIndex) => (
            <div key={pIndex} className="grid grid-cols-10 items-center !py-2 border-b border-gray-100 last:border-b-0 text-sm">
              <div className="col-span-3 min-w-[200px] text-red-600 truncate !pr-2">{product.productId || 'N/A'}</div>
              <div className="col-span-3 min-w-[300px]">{product.productTitle.substr(0,40) || 'N/A'}</div>
              <div className="w-10 h-10 overflow-hidden rounded min-w-[80px]">
                <img
                  src={product.images || "https://via.placeholder.com/40"}
                  alt={product.productTitle}
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.onerror = null; e.target.src = "https://via.placeholder.com/40" }}
                />
              </div>
              <div className="min-w-[80px]">{product.quantity}</div>
              <div className="font-medium min-w-[100px]">{product.price}</div>
              <div className="font-medium min-w-[100px]">{product.subTotal || product.price}</div>
            </div>
          ))}
      </div>
    </>
  );
};

export default OrderRow;