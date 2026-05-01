import React, { forwardRef, useEffect, useState } from 'react'
import './App.css'
import './responsive.css'
import Header from './Components/Header'
import { BrowserRouter,Route,Routes, useNavigate } from 'react-router-dom'
import Home from "./Pages/Home/home.jsx"
import ProductListing from './Pages/ProductListing/ProductListing.jsx'
import Footer from './Components/Footer/Footer.jsx'
import ProductDetail from './Pages/ProductDetail/ProductDetail.jsx'
import { createContext } from 'react'
import Login from './Pages/Login/Login.jsx'
import Register from './Pages/Register/Register.jsx'
import Verify from './Pages/Verify/index.jsx'
import CheckOut from "./Pages/CheckOut/index.jsx"
import toast, { Toaster } from 'react-hot-toast';
import ForgotPass from './Pages/ForgotPassword/ForgotPass.jsx'
import Profile from './Pages/MyProfile/Profile.jsx'
import { getData, postData } from './utils/api.js'
import Address from './Pages/MyProfile/Address.jsx'
import ViewCart from './Components/CaartPannel/ViewCart.jsx'
import MyList from './Pages/MyProfile/MyList.jsx'
import SearchPage from './Pages/Search/SearchPage.jsx'
import Order from './Pages/MyProfile/Order.jsx'
import BlogData from './Components/BlogItem/BlogData.jsx'
import SuccessOrder from './Pages/CheckOut/SuccessOrder.jsx'
import CancelOrder from './Pages/CheckOut/CancelOrder.jsx'
import NotFound from './Pages/NotFound.jsx'

const myContext = createContext();


 function App() {
  
const [isLogin, setIsLogin] =useState(false);
const apiUrl = import.meta.env.VITE_API_URL;
const [openProductDetailModal, setOpenProductDetailModal] = useState({
  open:false,
  item:{}
});
const [userData , setUserData] = useState(null)
const [cartData , setCartData] = useState([]) 
const [catData , setCatData] = useState([])
const [myList , setMyList] = useState([])
const [openCartPannel, setOpenCartPannel] = useState(false);
const [searchData , setSearchData] = useState([])
const [windowWidth, setWindowWidth] = useState(window.innerWidth)
const [openFilter, setOpenFilter] = useState(false)
const [isFilterBtnShow, setIsFilterBtnShow] = useState(false)
const [openSearchPannel, setOpenSearchPannel] = useState(false)

const navigate = useNavigate()

//  const getCategory =  async () => {
//     const res = await getData(`/api/category/`).then((res)=>{
//       setCatData(res?.data)
//       // console.log( "app.js",res?.data)
//     })
//   }
  
  useEffect(()=>{
    const fetchData =  async () => {
      
   const token = localStorage.getItem("accessToken")
   if(token !==undefined && token !== null && token !== ""){
    setIsLogin(true)
    getData(`/api/user/userDetails`).then((res) => {
      setUserData(res.data);
       if(res?.response?.data?.error === true){
        if(res?.response?.data?.message === "jwt expired"  ){
           localStorage.removeItem("accessToken")
           localStorage.removeItem("refreshToken")
           setIsLogin(false)
          alertBox("error","your session is Closed please login again")
        }
      }
      if(res?.response?.data?.error === true){
        if(res?.response?.data?.message === "Provide Token || You have not login"  ){
           localStorage.removeItem("accessToken")
           localStorage.removeItem("refreshToken")
          alertBox("error","your session is Closed please login again")
           setIsLogin(false)
        }
      }
    })
      getCartItems();
      getMyList();

   }else{
    setIsLogin(false)
   }
    }
fetchData();
getCategory();
    },[isLogin, navigate])
// useEffect(() => {
//   const token = localStorage.getItem("accessToken");

//   if (token) {
//     setIsLogin(true);

//     getData(`/api/user/userDetails`)
//       .then((res) => {
//         if (res?.response?.data?.error === true) {
//           const msg = res?.response?.data?.message;

//           if (msg === "jwt expired" || msg === "Provide Token || You have not login") {
//             localStorage.removeItem("accessToken");
//             localStorage.removeItem("refreshToken");
//             setIsLogin(false);
//             navigate("/login");
//             alertBox("error", "Your session is closed. Please login again.");
//           }
//         } else {
//           setUserData(res.data);
//         }
//       })
//       getCartItems();

//       // .catch((err) => {
//       //   console.error("User detail fetch error:", err);
//       // });
//   } else {
//     setIsLogin(false);
//   }

//   getCategory();
// }, [isLogin, navigate]); 


  const toggleCartPannel = (newOpen) => () => {
    setOpenCartPannel(newOpen);
  };
const handleOpenProDetail = (status , item) => {
   setOpenProductDetailModal({
      open:status,
      item:item
    });
}
  const handleClose = () => {
    setOpenProductDetailModal({
      open:false,
      item:{}
    });
  };
  
  const openAlertBox = (status, msg)=>{
    if(status==="success"){
         toast.success(msg);
    }
     if(status==="error"){
         toast.error(msg);
    }
   
  }
const alertBox = (type, msg )=>{
  if(type==='success'){
    toast.success(msg)
  }
  if(type==="error"){
    toast.error(msg)
  }
}
//  const getCartItems = async ()=>{
// const res =  await  getData("/api/cart/get").then((res)=>{
//   console.log("getCartItem", res?.data)
//         if(res?.success === true ){
//         setCartData(res?.data)

//         }
//        })
//  } 
 // In your myContext provider file
const updateCartItem = (productId, updates) => {
  setCartData(prevCart =>
    prevCart.map(item =>
      item.productId === productId ? { ...item, ...updates } : item
    )
  );
};

// const addToCart = async (product, userId, quantity, setIsAdded)=>{
//   if(userId === undefined){

// alertBox("error","you are not login Please login first ")
// setIsAdded(false)
// return false

//   }
//   const data = {
//     productTitle:product?.name,
//     images:product?.images,
//     rating:product?.rating,
//     price:product?.price,
//     quantity:quantity ,
//     subTotal:parseInt(product?.price * quantity),
//     productId:product?.productId,
//     countInStock:product?.countInStock,
//     userId:userId,
//     brand:product?.brand,
//     oldPrice:product?.oldPrice,
//     size:product?.size,
//     weight:product?.weight,
//     ram:product?.ram,
//     discount:product?.discount,
    
//   }
//  await postData(`/api/cart/add`,data).then((res)=>{
//     if(res?.error === false){
//        alertBox("success",res.message)
//        getCartItems();
     
//     }else
//       (alertBox("error",res.message))
      
    

//   })
// }

// const getMyList = async ()=>{
//  await getData('/api/myList/get').then((res)=>{
//     setMyList(res?.data)
//   })
// }


// Get Categories
//todo:test
const getCategory = async () => {  //todo:test
  try {
    const res = await getData(`/api/category/`);
    setCatData(res?.data || []);
    // console.log("app.js", res?.data)
  } catch (error) {
    console.error("Error fetching categories:", error);
    alertBox("error", "Failed to fetch categories");
  }
};

// Get Cart Items
const getCartItems = async () => {
  try {
    const res = await getData("/api/cart/get");
    console.log("getCartItem", res?.data);
    if (res?.success === true) {
      setCartData(res?.data || []);
    }
  } catch (error) {
    console.error("Error fetching cart items:", error);
    alertBox("error", "Failed to fetch cart items");
  }
};

// Add to Cart
const addToCart = async (product, userId, quantity, setIsAdded) => {
  if (!userId) {
    alertBox("error", "You are not logged in. Please login first");
    setIsAdded(false);
    return;
  }

  const data = {
    productTitle: product?.name,
    images: product?.images,
    rating: product?.rating,
    price: product?.price,
    quantity: quantity,
    subTotal: parseInt(product?.price * quantity),
    productId: product?.productId,
    countInStock: product?.countInStock,
    userId: userId,
    brand: product?.brand,
    oldPrice: product?.oldPrice,
    size: product?.size,
    weight: product?.weight,
    ram: product?.ram,
    discount: product?.discount,
  };

  try {
    const res = await postData(`/api/cart/add`, data);
    if (res?.error === false) {
      alertBox("success", res.message);
      await getCartItems();
    } else {
      alertBox("error", res.message);
    }
  } catch (error) {
    console.error("Add to cart error:", error);
    alertBox("error", "Failed to add product to cart");
  }
};

// Get My List
const getMyList = async () => {
  try {
    const res = await getData('/api/myList/get');
    setMyList(res?.data || []);
  } catch (error) {
    console.error("Error fetching my list:", error);
    alertBox("error", "Failed to fetch your list");
  }
};

// useEffect for initial load
useEffect(() => {
  const initialize = async () => {
    try {
      const token = localStorage.getItem("accessToken");

      // Parallelize initial global data fetching
      const requests = [getCategory()];
      if (token) {
        setIsLogin(true);
        requests.push(getData(`/api/user/userDetails`).then(res => {
          setUserData(res?.data || {});
          if (res?.response?.data?.error) {
            const message = res.response.data.message;
            if (message === "jwt expired" || message === "Provide Token || You have not login") {
              localStorage.removeItem("accessToken");
              localStorage.removeItem("refreshToken");
              setIsLogin(false);
              alertBox("error", "Your session has expired. Please login again");
            }
          }
        }));
        requests.push(getCartItems());
        requests.push(getMyList());
      } else {
        setIsLogin(false);
      }

      await Promise.all(requests);
    } catch (error) {
      console.error("Initialization error:", error);
    }
  };

  initialize();
}, [isLogin, navigate]);
useEffect(()=>{
  const handleResize = ()=>{
  setWindowWidth(window.innerWidth)
}

  window.addEventListener("resize", handleResize);
  return ()=>{
    window.removeEventListener("resize", handleResize)
  }
  },[])


// In your myContext provider file
  const values ={
  openProductDetailModal,
  setOpenProductDetailModal,
  handleClose,
  setOpenCartPannel,
  toggleCartPannel,
  openCartPannel,
  openAlertBox,
  handleOpenProDetail,
  isLogin,
  setIsLogin,
  alertBox,
  setUserData,
  userData,
  catData,
  setCatData,
  addToCart,
  cartData,
  getCartItems,
  setCartData,
  updateCartItem,
  getMyList,
  myList,
  setMyList,
  searchData,
  setSearchData,
  windowWidth,
  setWindowWidth,
  openFilter, 
  setOpenFilter,
  isFilterBtnShow,
   setIsFilterBtnShow,
   openSearchPannel, 
   setOpenSearchPannel,
  }


  return (
    <>
    
    {/* <BrowserRouter> */}
    <myContext.Provider value={values}>
    <Header/>
    
    <Routes>
      <Route path='/' element={<Home/>} ></Route>
      <Route path='/productListing' exact={false} element={<ProductListing/>} ></Route>
      {/* <Route path='/productListing/:id' exact={false} element={<ProductListing/>} ></Route> */}

      <Route path='/productDetail/:id' exact={false} element={<ProductDetail />} ></Route>
      <Route path='/login' exact={false} element={<Login/>} ></Route>
      <Route path='/register' exact={false} element={<Register/>} ></Route>
      <Route path='/verify' exact={false} element={<Verify/>} ></Route>
      <Route path='/forgotPass' exact={false} element={<ForgotPass/>} ></Route>
      <Route path='/checkOut' exact={false} element={<CheckOut/>} ></Route>
      <Route path='/cart' exact={false} element={<ViewCart item={cartData}/>} ></Route>
      <Route path='/profile' exact={false} element={<Profile/>} ></Route>
      <Route path='/address' exact={false} element={<Address/>} ></Route>
      <Route path='/myList' exact={false} element={<MyList/>} ></Route>
      <Route path='/order' exact={false} element={<Order/>} ></Route>
      <Route path='/blogData' exact={false} element={<BlogData/>} ></Route>
      <Route path="/success" element={<SuccessOrder />} />
       <Route path="/cancel" element={<CancelOrder />} />
       <Route path="*" element={<NotFound />} />



      <Route path='/searchPage' exact={false} element={<SearchPage/>} ></Route>




    </Routes>
    <Footer/>
    </myContext.Provider>

    {/* </BrowserRouter> */}

   <Toaster />
{/* // ye dialog by footer ky inder ha  */}
{/* cart pannel drawer footer ky inder ha  */}
    </>
  )
}

export default App
export { myContext}
