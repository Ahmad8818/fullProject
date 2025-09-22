import React, { useState } from "react";
import {
  FormControl,
  Select,
  MenuItem,
  TextField,
  InputAdornment,
  Button,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import DeleteIcon from "@mui/icons-material/Delete";

const OrdersSection = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [openOrder, setOpenOrder] = useState(null);

  // Sample orders (same as yours)
  const orders = [
    {
      id: "6887b583228bdb479bba3d66a",
      paymentId: "CASH ON DELIVERY",
      name: "Ayush Kumar Mishra",
      phone: "919827886636",
      address:
        "Home\nAPJ Abdul Kalam Hall Of Residence\nBhubaneswar, Odisha - 751029 India\n919827886636",
      pincode: "751029",
      totalAmount: 2049,
      email: "amish***",
      userId: "68851af0228db479bb9ee08a",
      orderStatus: "Pending",
      date: "2025-07-28",
      products: [
        {
          productId: "68862fe9228bdb479bba7374",
          title: "Polo Collar Pure Cotton T-shirt",
          image:
            "https://placehold.co/40x40/E0F2F7/000000?text=T1",
          quantity: 1,
          price: "₹599.00",
        },
        {
          productId: "6887654228bdb479bba1f67a",
          title: "Men Opaque Casual Shirt",
          image:
            "https://placehold.co/40x40/E0F2F7/000000?text=S1",
          quantity: 1,
          price: "₹1,450.00",
        },
      ],
    },
    // ... your other orders
  ];

  const handleToggleOrder = (orderId) => {
    setOpenOrder(openOrder === orderId ? null : orderId);
  };

  const handleStatusChange = (orderId, newStatus) => {
    console.log(`Order ${orderId} status changed to: ${newStatus}`);
  };

  const handleDelete = (orderId) => {
    console.log(`Delete order ${orderId}`);
    // TODO: trigger API call or confirm dialog
  };

  return (
    <section className="bg-white shadow-md !p-6 !mt-8 rounded-lg">
      <div className="flex justify-between items-center !mb-6">
        <h3 className="text-2xl font-semibold text-gray-800">
          Recent Orders
        </h3>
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
            sx: { borderRadius: "8px" },
          }}
        />
      </div>

      {/* Orders table */}
      <div className="max-h-[600px] overflow-x-auto w-full rounded-lg shadow-md">
        <table className="w-full text-sm text-left text-gray-700">
          <thead className="bg-gray-100 text-xs uppercase sticky top-0 z-10">
            <tr>
              <th className="!px-4 !py-3"></th>
              <th className="!px-4 !py-3">ORDER ID</th>
              <th className="!px-4 !py-3">PAYMENT ID</th>
              <th className="!px-4 !py-3">NAME</th>
              <th className="!px-4 !py-3">PHONE</th>
              <th className="!px-4 !py-3">ADDRESS</th>
              <th className="!px-4 !py-3">PINCODE</th>
              <th className="!px-4 !py-3">TOTAL</th>
              <th className="!px-4 !py-3">EMAIL</th>
              <th className="!px-4 !py-3">USER ID</th>
              <th className="!px-4 !py-3">STATUS</th>
              <th className="!px-4 !py-3">DATE</th>
              <th className="!px-4 !py-3">ACTION</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <React.Fragment key={order.id}>
                <tr className="border-b">
                  <td className="!px-4 !py-2">
                    <Button
                      onClick={() => handleToggleOrder(order.id)}
                      className="!rounded-full"
                    >
                      {openOrder === order.id ? (
                        <KeyboardArrowUpIcon />
                      ) : (
                        <KeyboardArrowDownIcon />
                      )}
                    </Button>
                  </td>
                  <td className="!px-4 !py-3">{order.id}</td>
                  <td className="!px-4 !py-3">{order.paymentId}</td>
                  <td className="!px-4 !py-3">{order.name}</td>
                  <td className="!px-4 !py-3">{order.phone}</td>
                  <td className="!px-4 !py-3 whitespace-pre-wrap">
                    {order.address}
                  </td>
                  <td className="!px-4 !py-3">{order.pincode}</td>
                  <td className="!px-4 !py-3">{order.totalAmount}</td>
                  <td className="!px-4 !py-3">{order.email}</td>
                  <td className="!px-4 !py-3">{order.userId}</td>
                  <td className="!px-4 !py-3">
                    <FormControl
                      variant="outlined"
                      size="small"
                      sx={{ minWidth: 120 }}
                    >
                      <Select
                        value={order.orderStatus}
                        onChange={(e) =>
                          handleStatusChange(order.id, e.target.value)
                        }
                      >
                        <MenuItem value="Pending">Pending</MenuItem>
                        <MenuItem value="Confirm">Confirm</MenuItem>
                        <MenuItem value="Shipped">Shipped</MenuItem>
                        <MenuItem value="Delivered">Delivered</MenuItem>
                        <MenuItem value="Cancelled">Cancelled</MenuItem>
                      </Select>
                    </FormControl>
                  </td>
                  <td className="!px-4 !py-3">{order.date}</td>
                  <td className="!px-4 !py-3">
                    <DeleteIcon
                      className="text-red-500 cursor-pointer"
                      onClick={() => handleDelete(order.id)}
                    />
                  </td>
                </tr>

                {/* Expandable Products */}
                {openOrder === order.id && (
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
                            </tr>
                          </thead>
                          <tbody>
                            {order.products.map((product) => (
                              <tr
                                key={product.productId}
                                className="border-t"
                              >
                                <td className="!px-3 !py-2">
                                  {product.productId}
                                </td>
                                <td className="!px-3 !py-2">
                                  {product.title}
                                </td>
                                <td className="!px-3 !py-2">
                                  <img
                                    src={product.image}
                                    alt={product.title}
                                    className="w-10 h-10 rounded-full"
                                  />
                                </td>
                                <td className="!px-3 !py-2">
                                  {product.quantity}
                                </td>
                                <td className="!px-3 !py-2">
                                  {product.price}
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
      </div>
    </section>
  );
};

export default OrdersSection;
