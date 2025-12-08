import React from "react";
import PeopleIcon from "@mui/icons-material/People";
import CategoryIcon from "@mui/icons-material/Category";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import TrendingUpIcon from "@mui/icons-material/TrendingUp"; // replaces raw SVG
import { useContext } from "react";
import { myContext } from "../App";
import { useState } from "react";
import { getData } from "../utils/api";
import { useEffect } from "react";

const StatisticsCards = ({ stats }) => {
  const context = useContext(myContext)
  const [allUser, setAllUser] = useState("")
  const [allOrder, setAllOrder] = useState("")
  const [allPro, setAllPro] = useState("")

//todo:test
// Fetch all users
const getAlluser = async () => {
  try {
    const res = await getData('/api/user/getAllUser');
    setAllUser(res?.user || []);
  } catch (error) {
    console.error("Error fetching users:", error);
  }
};

// Fetch all orders
const getAllOrder = async () => {
  try {
    const res = await getData('/api/order/orderList');
    setAllOrder(res?.data || []);
  } catch (error) {
    console.error("Error fetching orders:", error);
  }
};

// Fetch all products
const getAllProduct = async () => {
  try {
    const res = await getData('/api/product/getAllProduct');
    setAllPro(res?.products || []);
  } catch (error) {
    console.error("Error fetching products:", error);
  }
};

  // const getAlluser = async ()=>{
  //  await getData('/api/user/getAllUser').then((res)=>{
  //     setAllUser(res?.user)
  //   })
  // }
  // const getAllOrder = async ()=>{
  //  await getData('/api/order/orderList').then((res)=>{
  //     setAllOrder(res?.data)
  //   })
  // }
  // const getAllProduct = async ()=>{
  //  await getData('/api/product/getAllProduct').then((res)=>{
  //     setAllPro(res?.products)
  //   })
  // }


  useEffect(()=>{
    getAlluser();
    getAllOrder();
    getAllProduct();
  },[])
  const defaultStats = [
    {
      title: "Total Users",
      value: allUser?.length,
      color: "bg-green-500",
      icon: <PeopleIcon sx={{ fontSize: 40, opacity: 0.7 }} />,
    },
    {
      title: "Total Orders",
      value: allOrder?.length,
      color: "bg-blue-500",
      icon: <LocalShippingIcon sx={{ fontSize: 40, opacity: 0.7 }} />,
    },
    {
      title: "Total Products",
      value: allPro?.length,
      color: "bg-indigo-500",
      icon: <ShoppingCartIcon sx={{ fontSize: 40, opacity: 0.7 }} />,
    },
    {
      title: "Total Category",
      value: context?.catData?.length,
      color: "bg-red-500",
      icon: <CategoryIcon sx={{ fontSize: 40, opacity: 0.7 }} />,
    },
  ];

  const data = stats || defaultStats;

  return (
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {data.map((card) => (
        <div
          key={card.title}
          className={`${card.color} text-white p-6 rounded-lg shadow-md flex items-center justify-between`}
        >
          <div>
            <h4 className="text-sm font-semibold opacity-80">{card.title}</h4>
            <p className="text-4xl font-bold mt-1">{card.value}</p>
          </div>
          <div className="flex items-center gap-2">
            {card.icon}
            <TrendingUpIcon sx={{ fontSize: 32, opacity: 0.7 }} />
          </div>
        </div>
      ))}
    </section>
  );
};

export default StatisticsCards;
