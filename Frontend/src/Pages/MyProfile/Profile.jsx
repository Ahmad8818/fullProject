// import React, { useContext, useEffect, useState } from 'react';
// import MyOrders from "./Order";
// import MyWallet from "./Wallet";
// import PersonalInformation from "./PersonalInformation"
// import Addresses from "./Address";
// import { FaCloudUploadAlt } from "react-icons/fa";
// import { CiLogout } from "react-icons/ci";
// import { myContext } from '../../App';
// import { useNavigate } from 'react-router-dom';
// import CircularProgress from '@mui/material/CircularProgress';
// import {  uploadImages } from '../../utils/api';
// import MyList from './MyList';

// // Main App component
// const Profile = () => {
// const [activeSection, setActiveSection] = useState('personalInformation');
// const [preview,setPreview] =  useState([])
// const [uploading, setuploading] = useState(false)
// const context = useContext(myContext)
// const navigate = useNavigate()
// const selectedImages = [];
// const formData = new FormData();
// const name = context?.userData?.name
// const email = context?.userData?.email
// useEffect(()=>{
//   const token = localStorage.getItem("accessToken")
//   if(token === null ){
    
//     navigate("/")
//   }
// },[context?.isLogin])

// useEffect(()=>{
//   if(context?.userData?.avatar !== "" && context?.userData?.avatar !== undefined ){
// const userAvatar = []
//   userAvatar.push( context?.userData?.avatar)
//   setPreview(userAvatar)
//   }
// },[context?.userData])

// //image uploader 
// const onChangeFile = async (e, apiEndPoint) => {
//   try {
//     setPreview([])
//    const files = e.target.files
//   setuploading(true)
// for(var i = 0 ; i < files.length; i++){
//   if(files[i] &&  
//     (
//       files[i].type === 'image/jpeg' ||
//       files[i].type === 'image/jpg' ||
//       files[i].type === 'image/png' ||
//       files[i].type === 'image/webp' 
//     )){
//       const file = files[i];
//       selectedImages.push(file)
//       formData.append('avatar', file)
      
//       uploadImages("/api/user/userAvatar", formData).then((res)=>{
//         setuploading(false)
//         let avator = []
//         console.log(res)
//         avator.push(res?.data?.avator)
//         setPreview(avator)
//       })
//     }else{
//       context.alertBOx("error","please select a valid jpg & png image file ")
//       setuploading(false)
//       return false;
    
//     }
// }
//   } catch (error) {
//     console.log(error)
//   }
// }
//   // Function to render the main content based on the active section
//   const renderContent = () => {
//     switch (activeSection) {
//       case 'personalInformation':
//         return <PersonalInformation />;
//       // case 'myWallet':
//       //   return <MyWallet />;
//       case 'myList':
//         return <MyList />;
//       case 'myOrders':
//         return <MyOrders />;
//         case 'myRewards':
//         return <MyRewards />;
//       // case 'rewards':
//       //   return <Rewards />;
//       case 'addresses':
//         return <Addresses />;
//       // case 'paymentMethods':
//       //   return <PaymentMethods />;
//       // case 'logout':
//       //   return <Logout />;
//       default:
//         return <PersonalInformation />;
//     }
//   };

//   return (
//     //sideBar
//     <div className="min-h-screen  bg-gray-100 !p-4 font-sans flex items-center justify-center">
//       <div className="bg-white rounded-lg shadow-xl flex flex-col md:flex-row w-full max-w-6xl">
//         {/* Sidebar */}
//         <div className="w-full md:w-1/4  bg-gray-50 rounded-l-lg !p-6 border-r border-gray-200">
//           <div className="flex flex-col items-center !mb-6">
//             <div className="group w-18 h-18 !rounded-full bg-gray-300 !relative  overflow-hidden  flex items-center justify-center !mb-3">
//              {
//               uploading === true ?
//                   <CircularProgress color="inherit" />
//               :
//               <>
//               {
//                preview?.length !== 0 ? preview?.map((img, index ) => {
//                 return(
//                 <img 
//                 src={img}
//                 key={index}
//                 alt=" profile" />
//                 )
//                }) :
//                 <img 
//                 src={"/userAvatar.jpg"}
//                 alt="image profile " />
//               }

             
//               </>

//              }
              
//                 <div className="overlay  w-[100%] h-[100%] flex items-center justify-center cursor-pointer
//                  absolute  top-0 left-0 z-50 bg-[rgba(0,0,0,0.6)] opacity-0 transition-all group-hover:opacity-100 ">
//                   <FaCloudUploadAlt className='absolute text-[20px] text-[#fff]   '/> 
//                  <input 
//                  type="file" 
//                  accept='image/*'
//                  className='absolute top-0 left-0 w-full h-full opacity-0 ' 
//                  onChange={(e)=>{
//                   onChangeFile(e, "/api/user/userAvatar")
//                  }}
//                  name="avatar"
//                  />
//               </div>
             
//             </div>
//             <h2 className="text-xl font-semibold font-serif text-gray-800">{name}</h2>
//             <p className="text-sm text-gray-500 font-bold">{email}</p>
//             {/* <p className="text-sm text-gray-500">38.00$ Balance</p> */}
//           </div>

//           <nav>
//             <ul>
//               <SidebarLink icon="info" text="Personal Information"  section="personalInformation" activeSection={activeSection} setActiveSection={setActiveSection} />
//               <SidebarLink icon="myList" text="My List" section="myList" activeSection={activeSection} setActiveSection={setActiveSection} />
//               <SidebarLink icon="shopping-bag" text="My orders" section="myOrders" activeSection={activeSection} setActiveSection={setActiveSection} />

//               {/* <SidebarLink icon="wallet" text="My wallet" section="myWallet" activeSection={activeSection} setActiveSection={setActiveSection} /> */}
//               <SidebarLink icon="award" text="My Rewards" section="myRewards" activeSection={activeSection} setActiveSection={setActiveSection} />
//               {/* <SidebarLink icon="gift" text="Rewards" section="rewards" activeSection={activeSection} setActiveSection={setActiveSection} /> */}
//               <SidebarLink icon="map-pin" text="Addresses" section="addresses" activeSection={activeSection} setActiveSection={setActiveSection} />
//               {/* <SidebarLink icon="credit-card" text="Payment Methods" section="paymentMethods" activeSection={activeSection} setActiveSection={setActiveSection} /> */}
//               {/* <SidebarLink icon="logout" text="Logout" section="logout" activeSection={activeSection} setActiveSection={setActiveSection} /> */}

//             </ul>
//           </nav>
//         </div>

//         {/* Main Content Area */}
//         <div className="w-full !md:w-3/4 !p-8">
//           {renderContent()}
//         </div>
//       </div>
//     </div>
//   );
// };

// // SidebarLink component for navigation items
// const SidebarLink = ({ icon, text, section, activeSection, setActiveSection }) => {
//   const isActive = activeSection === section;
//   const iconMap = {
//      PersonalInformation: (
//       <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 !mr-3 " fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//         <path strokeLinecap="round" strokeLinejoin="round" d="M3 10v11l6-3 6 3 6-3V10a2 2 0 00-2-2H5a2 2 0 00-2 2z" />
//       </svg>
//     ),
//     wallet: (
//       <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 !mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//         <path strokeLinecap="round" strokeLinejoin="round" d="M3 10v11l6-3 6 3 6-3V10a2 2 0 00-2-2H5a2 2 0 00-2 2z" />
//       </svg>
//     ),
//     myList: (
//       <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 !mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//         <path strokeLinecap="round" strokeLinejoin="round" d="M3 10v11l6-3 6 3 6-3V10a2 2 0 00-2-2H5a2 2 0 00-2 2z" />
//       </svg>
//     ),
//     award: (
//       <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 !mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//         <path strokeLinecap="round" strokeLinejoin="round" d="M11.05 16.05L12 17l.95-.95m-4.9-4.9l-.95.95L12 17l4.9-4.9-.95-.95M12 21a9 9 0 110-18 9 9 0 010 18z" />
//       </svg>
//     ),
//     'shopping-bag': (
//       <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 !mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//         <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
//       </svg>
//     ),
//     info: (
//       <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 !mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//         <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
//       </svg>
//     ),
//     gift: (
//       <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 !mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//         <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
//       </svg>
//     ),
//     'map-pin': (
//       <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 !mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//         <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
//         <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
//       </svg>
//     ),
//     'credit-card': (
//       <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 !mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//         <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
//       </svg>
//     ),
//     'logout': (
//       <div className="h-5 w-5 !mr-3   "  >
//         <CiLogout className='text-[18px] font-bold ' />
//       </div>
      
//     ),

//   };

//   return (
//     <li className="mb-2">
//       <button
//         onClick={() => setActiveSection(section)}
//         className={`flex items-center w-full !py-2 !px-4 rounded-lg text-left transition-colors duration-200 ${
//           isActive ? 'bg-blue-100 text-blue-700 font-semibold' : 'text-gray-600 hover:bg-gray-100'
//         }`}
//       >
//         {iconMap[icon]}
//         {text}
//       </button>
//     </li>
//   );
// };



// // Placeholder components for other sections


// const MyRewards = () => (
//   <div className="!p-6 bg-white rounded-lg shadow-md">
//     <h3 className="text-2xl font-bold text-gray-800">My Rewards</h3>
//     <p className="text-gray-600 !mt-2">Content for My Rewards section will go here.</p>
//   </div>
// );



// const Rewards = () => (
//   <div className="!p-6 bg-white rounded-lg shadow-md">
//     <h3 className="text-2xl font-bold text-gray-800">Rewards</h3>
//     <p className="text-gray-600 !mt-2">Content for Rewards section will go here.</p>
//   </div>
// );



// const PaymentMethods = () => (
//   <div className="!p-6 bg-white rounded-lg shadow-md">
//     <h3 className="text-2xl font-bold text-gray-800">Payment Methods</h3>
//     <p className="text-gray-600 !mt-2">Content for Payment Methods section will go here.</p>
//   </div>
// );

// const Logout = () => (
//   <div className="!p-6 bg-white rounded-lg shadow-md">
//     <h3 className="text-2xl font-bold text-gray-800">Logout</h3>
//     <p className="text-gray-600 !mt-2">Content for Logout Methods section will go here.</p>
//   </div>
// );


// export default Profile;




import React, { useContext, useEffect, useState } from 'react';
import MyOrders from "./Order";
import MyWallet from "./Wallet";
import PersonalInformation from "./PersonalInformation"
import Addresses from "./Address";
import { FaCloudUploadAlt } from "react-icons/fa";
import { CiLogout } from "react-icons/ci";
import { myContext } from '../../App';
import { useNavigate } from 'react-router-dom';
import CircularProgress from '@mui/material/CircularProgress';
import {  uploadImages } from '../../utils/api';
import MyList from './MyList';

// Main App component
const Profile = () => {
// --- ⭐ FIX 1: Initialize state from localStorage ---
const [activeSection, setActiveSection] = useState(() => {
  const savedSection = localStorage.getItem('profileActiveSection');
  return savedSection || 'personalInformation';
});
// ---------------------------------------------------

const [preview,setPreview] =  useState([])
const [uploading, setuploading] = useState(false)
const context = useContext(myContext)
const navigate = useNavigate()
const selectedImages = [];
const formData = new FormData();
const name = context?.userData?.name
const email = context?.userData?.email

// --- ⭐ FIX 2: Save activeSection to localStorage on change ---
useEffect(() => {
  localStorage.setItem('profileActiveSection', activeSection);
}, [activeSection]);
// -------------------------------------------------------------

useEffect(()=>{
  const token = localStorage.getItem("accessToken")
  if(token === null ){
    
    navigate("/")
  }
},[context?.isLogin])

useEffect(()=>{
  if(context?.userData?.avatar !== "" && context?.userData?.avatar !== undefined ){
const userAvatar = []
  userAvatar.push( context?.userData?.avatar)
  setPreview(userAvatar)
  }
},[context?.userData])

//image uploader 
const onChangeFile = async (e, apiEndPoint) => {
  try {
    setPreview([])
   const files = e.target.files
  setuploading(true)
for(var i = 0 ; i < files.length; i++){
  if(files[i] &&  
    (
      files[i].type === 'image/jpeg' ||
      files[i].type === 'image/jpg' ||
      files[i].type === 'image/png' ||
      files[i].type === 'image/webp' 
    )){
      const file = files[i];
      selectedImages.push(file)
      formData.append('avatar', file)
      
      uploadImages("/api/user/userAvatar", formData).then((res)=>{
        setuploading(false)
        let avator = []
        console.log(res)
        avator.push(res?.data?.avator)
        setPreview(avator)
      })
    }else{
      context.alertBOx("error","please select a valid jpg & png image file ")
      setuploading(false)
      return false;
    
    }
}
  } catch (error) {
    console.log(error)
  }
}
  // Function to render the main content based on the active section
  const renderContent = () => {
    switch (activeSection) {
      case 'personalInformation':
        return <PersonalInformation />;
      // case 'myWallet':
      //   return <MyWallet />;
      case 'myList':
        return <MyList />;
      case 'myOrders':
        return <MyOrders />;
        case 'myRewards':
        return <MyRewards />;
      // case 'rewards':
      //   return <Rewards />;
      case 'addresses':
        return <Addresses />;
      // case 'paymentMethods':
      //   return <PaymentMethods />;
      // case 'logout':
      //   return <Logout />;
      default:
        return <PersonalInformation />;
    }
  };

  return (
    //sideBar
    <div className="min-h-screen  bg-gray-100 !p-4 font-sans flex items-center justify-center">
      <div className="bg-white rounded-lg shadow-xl flex flex-col md:flex-row w-full max-w-6xl">
        {/* Sidebar */}
        <div className="w-full md:w-1/4  bg-gray-50 rounded-l-lg !p-6 border-r border-gray-200">
          <div className="flex flex-col items-center !mb-6">
            <div className="group w-18 h-18 !rounded-full bg-gray-300 !relative  overflow-hidden  flex items-center justify-center !mb-3">
             {
              uploading === true ?
                  <CircularProgress color="inherit" />
              :
              <>
              {
               preview?.length !== 0 ? preview?.map((img, index ) => {
                return(
                <img 
                src={img}
                key={index}
                alt=" profile" />
                )
               }) :
                <img 
                src={"/userAvatar.jpg"}
                alt="image profile " />
              }

             
              </>

             }
              
                <div className="overlay  w-[100%] h-[100%] flex items-center justify-center cursor-pointer
                 absolute  top-0 left-0 z-50 bg-[rgba(0,0,0,0.6)] opacity-0 transition-all group-hover:opacity-100 ">
                  <FaCloudUploadAlt className='absolute text-[20px] text-[#fff]   '/> 
                 <input 
                 type="file" 
                 accept='image/*'
                 className='absolute top-0 left-0 w-full h-full opacity-0 ' 
                 onChange={(e)=>{
                  onChangeFile(e, "/api/user/userAvatar")
                 }}
                 name="avatar"
                 />
              </div>
             
            </div>
            <h2 className="text-xl font-semibold font-serif text-gray-800">{name}</h2>
            <p className="text-sm text-gray-500 font-bold">{email}</p>
            {/* <p className="text-sm text-gray-500">38.00$ Balance</p> */}
          </div>

          <nav>
            <ul>
              <SidebarLink icon="info" text="Personal Information"  section="personalInformation" activeSection={activeSection} setActiveSection={setActiveSection} />
              <SidebarLink icon="myList" text="My List" section="myList" activeSection={activeSection} setActiveSection={setActiveSection} />
              <SidebarLink icon="shopping-bag" text="My orders" section="myOrders" activeSection={activeSection} setActiveSection={setActiveSection} />

              {/* <SidebarLink icon="wallet" text="My wallet" section="myWallet" activeSection={activeSection} setActiveSection={setActiveSection} /> */}
              <SidebarLink icon="award" text="My Rewards" section="myRewards" activeSection={activeSection} setActiveSection={setActiveSection} />
              {/* <SidebarLink icon="gift" text="Rewards" section="rewards" activeSection={activeSection} setActiveSection={setActiveSection} /> */}
              <SidebarLink icon="map-pin" text="Addresses" section="addresses" activeSection={activeSection} setActiveSection={setActiveSection} />
              {/* <SidebarLink icon="credit-card" text="Payment Methods" section="paymentMethods" activeSection={activeSection} setActiveSection={setActiveSection} /> */}
              {/* <SidebarLink icon="logout" text="Logout" section="logout" activeSection={activeSection} setActiveSection={setActiveSection} /> */}

            </ul>
          </nav>
        </div>

        {/* Main Content Area */}
        <div className="w-full !md:w-3/4 !p-8">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

// SidebarLink component for navigation items
const SidebarLink = ({ icon, text, section, activeSection, setActiveSection }) => {
  const isActive = activeSection === section;
  const iconMap = {
     PersonalInformation: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 !mr-3 " fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 10v11l6-3 6 3 6-3V10a2 2 0 00-2-2H5a2 2 0 00-2 2z" />
      </svg>
    ),
    wallet: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 !mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 10v11l6-3 6 3 6-3V10a2 2 0 00-2-2H5a2 2 0 00-2 2z" />
      </svg>
    ),
    myList: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 !mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 10v11l6-3 6 3 6-3V10a2 2 0 00-2-2H5a2 2 0 00-2 2z" />
      </svg>
    ),
    award: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 !mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.05 16.05L12 17l.95-.95m-4.9-4.9l-.95.95L12 17l4.9-4.9-.95-.95M12 21a9 9 0 110-18 9 9 0 010 18z" />
      </svg>
    ),
    'shopping-bag': (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 !mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
      </svg>
    ),
    info: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 !mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    gift: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 !mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    'map-pin': (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 !mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    'credit-card': (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 !mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
      </svg>
    ),
    'logout': (
      <div className="h-5 w-5 !mr-3   "  >
        <CiLogout className='text-[18px] font-bold ' />
      </div>
      
    ),

  };

  return (
    <li className="mb-2">
      <button
        onClick={() => setActiveSection(section)}
        className={`flex items-center w-full !py-2 !px-4 rounded-lg text-left transition-colors duration-200 ${
          // Sidebar color update to #ff5252
          isActive 
            ? 'bg-[#ff5252]/10 text-[#ff5252] font-semibold' 
            : 'text-gray-600 hover:bg-[#ff5252]/5 hover:text-[#ff5252]' 
        }`}
      >
        {iconMap[icon]}
        {text}
      </button>
    </li>
  );
};



// Placeholder components for other sections


const MyRewards = () => (
  <div className="!p-6 bg-white rounded-lg shadow-md">
    <h3 className="text-2xl font-bold text-gray-800">My Rewards</h3>
    <p className="text-gray-600 !mt-2">Content for My Rewards section will go here.</p>
  </div>
);



const Rewards = () => (
  <div className="!p-6 bg-white rounded-lg shadow-md">
    <h3 className="text-2xl font-bold text-gray-800">Rewards</h3>
    <p className="text-gray-600 !mt-2">Content for Rewards section will go here.</p>
  </div>
);



const PaymentMethods = () => (
  <div className="!p-6 bg-white rounded-lg shadow-md">
    <h3 className="text-2xl font-bold text-gray-800">Payment Methods</h3>
    <p className="text-gray-600 !mt-2">Content for Payment Methods section will go here.</p>
  </div>
);

const Logout = () => (
  <div className="!p-6 bg-white rounded-lg shadow-md">
    <h3 className="text-2xl font-bold text-gray-800">Logout</h3>
    <p className="text-gray-600 !mt-2">Content for Logout Methods section will go here.</p>
  </div>
);


export default Profile;


