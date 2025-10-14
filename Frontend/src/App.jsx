import React, { forwardRef, useEffect, useState } from 'react'
import './App.css'
import Header from './Components/Header'
import { BrowserRouter,Route,Routes, useNavigate } from 'react-router-dom'
import Home from "./Pages/Home/home.jsx"
import ProductListing from './Pages/ProductListing/ProductListing.jsx'
import Footer from './Components/Footer/Footer.jsx'
import ProductDetail from './Pages/ProductDetail/ProductDetail.jsx'
import { createContext } from 'react'
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import Slide from '@mui/material/Slide';
import ProductZoom from './Components/ProductZoom/index.jsx'
import { IoClose } from "react-icons/io5";
import ProductContent from './Pages/ProductDetail/ProductContent.jsx'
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

const myContext = createContext();

const Transition = forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});
 function App() {
  
const [isLogin, setIsLogin] =useState(false);
const apiUrl = import.meta.env.VITE_API_URL;
const [openProductDetailModal, setOpenProductDetailModal] = useState({
  open:false,
  item:{}
});
const [fullWidth, setFullWidth] = React.useState(true);
const [maxWidth, setMaxWidth] = React.useState('lg');
const [userData , setUserData] = useState(null)
const [cartData , setCartData] = useState({})
  // const handleClickOpen = () => {
  //   setOpenProductDetailModal(true);
  // };
const [catData , setCatData] = useState([])
const [openCartPannel, setOpenCartPannel] = useState(false);
const navigate = useNavigate()

 const getCategory =  async () => {
    const res = await getData(`/api/category/`).then((res)=>{
      setCatData(res?.data)
      console.log( "app.js",res?.data)
    })
  }
  
  useEffect(()=>{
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

   }else{
    setIsLogin(false)
   }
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
 const getCartItems = async ()=>{
const res =  await  getData("/api/cart/get").then((res)=>{
  console.log("getCartItem", res?.data)
        if(res?.success === true ){
        setCartData(res?.data)

        }
       })
 } 
const addToCart = async (product, userId, quantity, setIsAdded)=>{
  if(userId === undefined){

alertBox("error","you are not login Please login first ")
setIsAdded(false)
return false

  }
  const data = {
    productTitle:product?.name,
    images:product?.images,
    rating:product?.rating,
    price:product?.price,
    quantity:quantity ,
    subTotal:parseInt(product?.price * quantity),
    productId:product?._id,
    countInStock:product?.countInStock,
    userId:userId,
  }
 await postData(`/api/cart/add`,data).then((res)=>{
    if(res?.error === false){
       alertBox("success",res.message)
       getCartItems();
     
    }else
      (alertBox("error",res.message))
      
    

  })
}

  const values ={
  setOpenProductDetailModal,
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
  }

  return (
    <>
    
    {/* <BrowserRouter> */}
    <myContext.Provider value={values}>
    <Header/>
    <Routes>
      <Route path='/' element={<Home/>} ></Route>
      <Route path='/productListing' exact={false} element={<ProductListing/>} ></Route>
      <Route path='/productDetail/:id' exact={false} element={<ProductDetail />} ></Route>
      <Route path='/login' exact={false} element={<Login/>} ></Route>
      <Route path='/register' exact={false} element={<Register/>} ></Route>
      <Route path='/verify' exact={false} element={<Verify/>} ></Route>
      <Route path='/forgotPass' exact={false} element={<ForgotPass/>} ></Route>
      <Route path='/checkOut' exact={false} element={<CheckOut/>} ></Route>
      <Route path='/cart' exact={false} element={<ViewCart/>} ></Route>
      <Route path='/profile' exact={false} element={<Profile/>} ></Route>
      <Route path='/address' exact={false} element={<Address/>} ></Route>


    </Routes>
    <Footer/>
    </myContext.Provider>

    {/* </BrowserRouter> */}

   <Toaster />

    <Dialog
        open={openProductDetailModal.open}
        fullWidth={fullWidth}
        maxWidth={maxWidth}
        slots={{
          transition: Transition,
        }}
        keepMounted
        onClose={  handleClose }
        aria-describedby="alert-dialog-slide-description"
        className='productModal !rounded-md'
      >
        
        <DialogContent>
         <div className="flex items-center w-full prodModalContainer relative  ">
           <Button className=' !w-[45px] !h-[45px] !text-[35px] !min-w-[40px] !rounded-full !text-[black] !absolute  !-top-3
          !-right-4 !bg-[#f1f1f1]  '
           onClick={  handleClose}><IoClose/></Button>

          {
            openProductDetailModal?.item?.length !== 0 &&
            <>
            <div className="col1 w-[40%] overflow-hidden ">
            <ProductZoom images={openProductDetailModal?.item?.images} />
            
          </div>
          <div className="col2 w-[60%] !py-8 !px-8 productContent ">
             <ProductContent item={openProductDetailModal?.item}/>
          </div>
            </>
          }
          
          
         </div>
        </DialogContent>
        
      </Dialog>


      {/* cart pannel drawer footer ky inder ha  */}
    </>
  )
}

export default App
export { myContext}
