 
import React, { useEffect, useState } from "react";
import {
  Button,
  CircularProgress,
} from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import { getData } from "../../utils/api";

const Order = () => {
  const [openOrder, setOpenOrder] = useState(null);
const [loading, setLoading] = useState(false);
  const [orders, setOrders] = useState([]); // Use mockOrders for testing, or an empty array
  
const getOrder = async (page=1) => {
  try {
    setLoading(true);
  await getData(`/api/order/getMyOrder?page=${page}&perPage=6`).then((res) => {
      setOrders(res?.data || []);
      setLoading(false);
    })
  } catch (error) {
    setLoading(true)
     console.error(`error in order ${error}`)
  }
}
   
  useEffect(() => {
     getOrder()
    
  },[]);

  

  const handleToggleOrder = (orderId) => {
    setOpenOrder(openOrder === orderId ? null : orderId);
  };

  

  return (
    <section className="bg-white   shadow-md !p-6 !mt-8 rounded-lg flex item-center justify-center  ">
      

      {/* Orders table */}
      <div className="max-h-[600px] overflow-x-scroll w-full lg:w-[58vw]   h-[80vh] overflow-y-scroll rounded-lg ">
        {
          loading ? (
            <div className="w-full h-full flex !items-center !justify-center">
              <CircularProgress className="!text-gray-400"/>
            </div>
          ) :
          (
            <table className="w-full text-sm text-left text-gray-700">
          <thead className="bg-gray-100 text-xs uppercase sticky top-0 z-10">
            <tr>
              <th className="!px-4 !py-3"></th>
              <th className="!px-4 !py-3">ORDER ID</th>
              <th className="!px-4 !py-3">STATUS</th>
              <th className="!px-4 !py-3">PAYMENT ID</th>
              <th className="!px-4 !py-3">NAME</th>
              <th className="!px-4 !py-3">PHONE</th>
              <th className="!px-4 !py-3">ADDRESS</th>
              <th className="!px-4 !py-3">PINCODE</th>
              <th className="!px-4 !py-3">TOTAL</th>
              <th className="!px-4 !py-3">EMAIL</th>
              <th className="!px-4 !py-3">USER ID</th>
              <th className="!px-4 !py-3">DATE</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order, ind) => (
              <React.Fragment key={order?._id}>
                <tr className="border-b">
                  <td className="!px-4 !py-2">
                    <Button
                      onClick={() => handleToggleOrder(order?._id)}
                      className="!rounded-full"
                    >
                      {openOrder === order?._id ? (
                        <KeyboardArrowUpIcon />
                      ) : (
                        <KeyboardArrowDownIcon />
                      )}
                    </Button>
                  </td>
                  <td className="!px-4 !py-3">{order?._id || "Cash On Delivery"}</td>
                  <td className="!px-4 !py-3">
                    
                        <span className={`text-white text-xs font-semibold !px-3 !py-1 rounded-sm 
                          ${order.order_status === 'confirm' && 'bg-green-500' } 
                          ${order.order_status === 'pending' && 'bg-yellow-500'}
                          ${order.order_status === 'cancelled' && 'bg-red-600'}
                          ${order.order_status === 'shipped' && 'bg-orange-500'}
                          ${order.order_status === 'delivered' && 'bg-green-300'}

                          
                          `}>
            {order.order_status || 'Pending'}
          </span>
                     
                  </td>
                  <td className="!px-4 !py-3">{order?.payment_status || "Cash On Delivery"  }</td>
                  <td className="!px-4 !py-3">{order?.userId?.name || 'N/A'}</td>
                  <td className="!px-4 !py-3">{order.delivery_address?.mobile || 'N/A'}</td>
                  <td className="!px-4 !py-3 whitespace-pre-wrap">
                     {/* {order.delivery_address?.address_line || 'N/A'} */}
                     <span className="bg-gray-200 text-xs !px-2 !py-0.5 rounded-sm self-start !mb-1">
            {order.delivery_address?.addressType || 'N/A'}
          </span>
          <br />
          <span className="text-gray-600 text-xs truncate">
            {order.delivery_address?.address_line || 'N/A'}
          </span>
          <br />
          <span className="text-gray-600 text-xs truncate">
            {order.delivery_address?.landMark || 'N/A'}
          </span>
          <br />
          <span className="text-gray-600 text-xs truncate">
            {order.delivery_address?.city || 'N/A'},
            {order.delivery_address?.country || 'N/A'}
          </span>
                  </td>
                  <td className="!px-4 !py-3">{order.delivery_address?.pincode || 'N/A'}</td>
                  <td className="!px-4 !py-3">{order?.totalAmt}</td>
                  <td className="!px-4 !py-3">{order?.userId?.email}</td>
                  <td className="!px-4 !py-3">{order.userId?._id || 'N/A'}</td>
                  
                  <td className="!px-4 !py-3">{new Date(order.createdAt).toLocaleDateString() || 'N/A'}</td>
                  
                </tr>

                {/* Expandable Products */}
                {openOrder === order?._id && (
                  <tr className="border-b bg-gray-50">
                    <td className="!px-4 !py-2" colSpan={13}>
                      <div className="max-h-64 overflow-y-auto border border-gray-200 rounded">
                        <table className="min-w-full text-sm text-left text-gray-700">
                          <thead className="bg-gray-200 text-xs uppercase sticky top-0 z-10">
                            <tr>
                              <th className="!px-3 !py-2">PRODUCT ID</th>
                              <th className="!px-3 !py-2">TITLE</th>
                              <th className="!px-3 !py-2">IMAGE</th>
                              <th className="!px-3 !py-2">QTY</th>
                              <th className="!px-3 !py-2">PRICE</th>
                              <th className="!px-3 !py-2"> Total PRICE</th>

                            </tr>
                          </thead>
                          <tbody>
                            {order.products.map((product) => (
                              <tr
                                key={product.productId}
                                className="border-t"
                              >
                                <td className="!px-3 !py-2">
                                  {product.productId || 'N/A'}
                                </td>
                                <td className="!px-3 !py-2">
                                  {product.productTitle?.substr(0,60)}
                                </td>
                                <td className="!px-3 !py-2">
                                  <img
                                    src={product.images}
                                    alt={product.productTitle}
                                    className="w-10 h-10 rounded-full"
                                  />
                                </td>
                                <td className="!px-3 !py-2">
                                  {product.quantity}
                                </td>
                                <td className="!px-3 !py-2">
                                  {product.price}
                                </td>
                                 <td className="!px-3 !py-2">
                                  {product.subTotal || product.price}
                                </td>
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
      )
        }
      </div>
    </section>
  );
};

export default Order;
