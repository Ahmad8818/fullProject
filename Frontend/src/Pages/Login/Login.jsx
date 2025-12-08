import React, { useState, useRef, useEffect, useContext } from 'react';
import { FaEye,FaEyeSlash } from "react-icons/fa";
import "./Style.css"
import CircularProgress from '@mui/material/CircularProgress';
import { Link, useNavigate } from 'react-router-dom';
import { myContext } from '../../App';
import { Button } from '@mui/material';
import { postData } from '../../utils/api';
import { getAuth, signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { fireBaseApp } from '../../fireBase';
const auth = getAuth(fireBaseApp);
const googleProvider = new GoogleAuthProvider();
// Main App component
const Login = () => {
 const navigate = useNavigate();
  const context =useContext(myContext)
const [formData, setFormData] = useState({
        email: '', // Or username
        password: ''
    });

const [showPassword, setShowPassword] = useState(false);
const [isLoading, setIsLoding] = useState(false);
const emailRegex=/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
const [otp, setOtp] = useState('');
const [message, setMessage] = useState('');

    // State to track the name of the currently focused input field
const [focusedField, setFocusedField] = useState(null);

    // Ref for password input field to control cursor position
const passwordInputRef = useRef(null);




    // Handle input changes and update state
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevData => ({
            ...prevData,
            [name]: value
        }));
    };

    // Handle input focus
    const handleFocus = (e) => {
        setFocusedField(e.target.name);
    };

    // Handle input blur
    const handleBlur = () => {
        setFocusedField(null);
    };

    // Toggle password visibility
    const togglePasswordVisibility = () => {
        setShowPassword(prev => !prev);

        // Capture current cursor position BEFORE type change
        const currentCursorPos = passwordInputRef.current ? passwordInputRef.current.selectionStart : 0;

        // Use requestAnimationFrame to ensure the DOM update (type change) has occurred
        // before trying to set the selection range.
        requestAnimationFrame(() => {
            if (passwordInputRef.current) {
                const input = passwordInputRef.current;
                input.focus(); // Ensure input is focused
                // Set cursor to the previously captured position
                input.setSelectionRange(currentCursorPos, currentCursorPos);
            }
        });
    };

    const preventBlur = (e) => {
        e.preventDefault(); // This stops the input from losing focus
    };

//     const handleSubmit = (e) => {
//         e.preventDefault();
//         setIsLoding(true);
//         if(!emailRegex.test(formData.email) ){
//             context.alertBox("error","please enter email")
//                 setIsLoding(false)
//              return flase
//              } 
//          if( formData.password.length < 5){
//             context.alertBox("error","please enter password")
//             setIsLoding(false)
//              return flase
//         }
//         postData("/api/user/login", formData, { withCredentials: true}).then((res) => {
//             console.log("loginData", res?.message)

//              if(res?.error !== true){
//             setIsLoding(false)
//             context.alertBox("success", res?.message );
            
//             setFormData({
//                 email:"",
//                 password:"",
//             });
//             localStorage.setItem("accessToken", res?.data?.accessToken);
//             localStorage.setItem("refreshToken", res?.data?.refreshToken);
//            context.setIsLogin(true)
//             navigate("/")
//             }else{
//                 context.alertBox("error", res?.message);
//                 //  localStorage.setItem("userEmail1", formData?.email)
//                 // localStorage.setItem("action", "verifyEmail")
//                 // navigate("/verify")
//                 setIsLoding(false)
//             }
            
           
//         })

//         console.log('Login form submitted:', formData);
       
//     };

//     // Handle Google Sign-up/Login
//     // const handleGoogleLogin = () => {
//     //     signInWithPopup(auth, googleProvider)
//     //   .then((result) => {
//     //     // This gives you a Google Access Token. You can use it to access the Google API.
//     //     const credential = GoogleAuthProvider.credentialFromResult(result);
//     //     const token = credential.accessToken;
//     //     // The signed-in user info.
//     //     const user = result.user;
//     //     const field={
//     //         name: user.providerData[0].displayName,
//     //         email: user.providerData[0].email,
//     //         password:null,
//     //         avatar:user.providerData[0].photoURL,
//     //         mobile:user.providerData[0].phoneNumber,
//     //         // signUpWithGoogle:true,
//     //     }
    
//     //       postData("/api/user/authWithGoogle",field).then((res)=>{
    
//     //             console.log(res)
//     //             if(res?.error !== true){
//     //             setIsLoding(false)
//     //             context.alertBox("success", res?.message);
//     //             localStorage.setItem("userEmail",field.email)
//     //             localStorage.setItem("userName",field.name)
//     //             localStorage.setItem("accessToken",res?.data?.accessToken)
//     //             localStorage.setItem("refreshToken",field.res?.data?.refreshToken)
//     //             context?.setIsLogin(true)
    
    
                
//     //             navigate("/")
//     //             }else{
//     //                 context.alertBox("error", res?.message);
//     //                 setIsLoding(false)
//     //             }
                
//     //         })
//     //     console.log(user)
//     //     // IdP data available using getAdditionalUserInfo(result)
//     //     // ...
//     //   }).catch((error) => {
//     //     // Handle Errors here.
//     //     const errorCode = error.code;
//     //     const errorMessage = error.message;
//     //     // The email of the user's account used.
//     //     const email = error.customData.email;
//     //     // The AuthCredential type that was used.
//     //     const credential = GoogleAuthProvider.credentialFromError(error);
//     //     // ...
//     //   });    
        
//     //         console.log('Google Sign-up/Login clicked!');
            
//     //     };
// const handleGoogleLogin = () => {
//   const provider = new GoogleAuthProvider();
//   provider.setCustomParameters({ prompt: "select_account" }); // force account chooser

//   signInWithPopup(auth, provider)
//     .then((result) => {
//       const user = result.user;
//       const field = {
//         name: user.providerData[0].displayName,
//         email: user.providerData[0].email,
//         password: null,
//         avatar: user.providerData[0].photoURL,
//         mobile: user.providerData[0].phoneNumber,
//         role: "User",
//       };

//       postData("/api/user/authWithGoogle", field)
//         .then((res) => {
//           if (!res?.error) {
//             context.alertBox("success", res?.massage);
//             localStorage.setItem("userEmail", field.email);
//             localStorage.setItem("userName", field.name);
//             localStorage.setItem("accessToken", res.data.accessToken);
//             localStorage.setItem("refreshToken", res.data.refreshToken);
//             context.setIsLogin(true);
//             navigate("/");
//           } else {
//             context.alertBox("error", res?.massage);
//           }
//         });
//     })
//     .catch((error) => console.error("Google login error:", error));
// };


//      const forgotPassword = ()=>
//         {
//            if(formData.email === ""  ){
//                 context.alertBox("error", "Please enter email id first");
//             return false
//             }else{
//                 context.alertBox("success", `Otp send `);
//                 localStorage.setItem("userEmail", formData.email)
//                 localStorage.setItem("actionType", "forgotPassword")
               
//                // if (otp.length === 6) {
//       // Simulate API call for OTP verification
//       postData("/api/user/forgotPassword",{
        
//         email: formData.email
//       }).then((res)=>{
//          if(res?.error === false){
//           context.alertBox("success",res?.message)
//           navigate("/verify")
//          }else{
//           context.alertBox("error",res?.message)

//          }
//       })
//       setTimeout(() => {
//        //if (otp === otp) { 
//        // } else {
//         //  setMessage('Invalid OTP. Please try again.');
//        // }
//         setIsLoding(false); // Hide loading state
//       }, 1500); // Simulate network delay
//     //} else {
//       setMessage('Please enter a complete 6-digit OTP.');
//       setIsLoding(false); // Hide loading state
//     //}  
//             }
//         }
    
// LOGIN
const handleSubmit = async (e) => { // Note:test
  e.preventDefault();
  setIsLoding(true);

  try {
    // Validation
    if (!emailRegex.test(formData.email)) {
      context.alertBox("error", "Please enter a valid email");
      return;
    }

    if (formData.password.length < 5) {
      context.alertBox("error", "Password must be at least 5 characters");
      return;
    }

    // API call
    const res = await postData("/api/user/login", formData, { withCredentials: true });
    console.log("loginData", res?.message);

    if (res?.error !== true) {
      context.alertBox("success", res?.message);
      setFormData({ email: "", password: "" });
      localStorage.setItem("accessToken", res?.data?.accessToken);
      localStorage.setItem("refreshToken", res?.data?.refreshToken);
      context.setIsLogin(true);
      navigate("/");
    } else {
      context.alertBox("error", res?.message);
    }

  } catch (error) {
    console.error("Login Error:", error);
    context.alertBox("error", "Something went wrong during login");
  } finally {
    setIsLoding(false);
  }

  console.log('Login form submitted:', formData);
};

// GOOGLE LOGIN
const handleGoogleLogin = async () => {// Note:test
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });

  try {
    const result = await signInWithPopup(auth, provider);
    const user = result.user;

    const field = {
      name: user.providerData[0].displayName,
      email: user.providerData[0].email,
      password: null,
      avatar: user.providerData[0].photoURL,
      mobile: user.providerData[0].phoneNumber,
      role: "User",
    };

    const res = await postData("/api/user/authWithGoogle", field);

    if (!res?.error) {
      context.alertBox("success", res?.massage);
      localStorage.setItem("userEmail", field.email);
      localStorage.setItem("userName", field.name);
      localStorage.setItem("accessToken", res.data.accessToken);
      localStorage.setItem("refreshToken", res.data.refreshToken);
      context.setIsLogin(true);
      navigate("/");
    } else {
      context.alertBox("error", res?.massage);
    }

  } catch (error) {
    console.error("Google login error:", error);
    context.alertBox("error", "Google login failed");
  }
};

// FORGOT PASSWORD
const forgotPassword = async () => {// Note:test
  if (formData.email === "") {
    context.alertBox("error", "Please enter email id first");
    return;
  }

  setIsLoding(true);

  try {
    context.alertBox("success", "OTP sent");
    localStorage.setItem("userEmail", formData.email);
    localStorage.setItem("actionType", "forgotPassword");

    const res = await postData("/api/user/forgotPassword", { email: formData.email });

    if (res?.error === false) {
      context.alertBox("success", res?.message);
      navigate("/verify");
    } else {
      context.alertBox("error", res?.message);
    }

  } catch (error) {
    console.error("Forgot Password Error:", error);
    context.alertBox("error", "Something went wrong while sending OTP");
  } finally {
    setIsLoding(false);
  }
};






    return (
        // Tailwind CSS for body-like styling
        <div className="font-inter bg-gray-100 flex items-center justify-center min-h-screen !p-4">
            {/* Custom CSS for keyframes and Font Awesome import */}
           

            <div className="card bg-white rounded-3xl shadow-xl overflow-hidden
                            transform transition-all duration-500 ease-out
                            hover:-translate-y-2 hover:shadow-2xl
                            w-full max-w-md !p-8 !space-y-6">

                <h2 className="text-4xl font-bold text-center text-gray-800 !mb-6">Login</h2>

                <form className="!space-y-6" onSubmit={handleSubmit}>
                    {/* Email/Username Input */}
                    <div className={`relative !mb-6 input-wrapper ${formData.email || focusedField === 'email' ? 'input-active' : ''}`}>
                        <input
                            type="text" // Can be 'email' or 'text' depending on preference
                            id="email"
                            name="email"
                            className={`input-field border-2 rounded-xl !py-3 !px-4 w-full
                                       transition-all duration-300 ease-in-out outline-none bg-transparent
                                       ${focusedField === 'email' ? 'border-red-500 ring-3 ring-red-200' : 'border-gray-300'}`}
                            placeholder=" "
                            value={formData.email}
                            onChange={handleChange}
                            onFocus={handleFocus}
                            onBlur={handleBlur}
                            disabled={isLoading === true ?true : false}
                        />
                        <label htmlFor="email">
                            Email or Username
                        </label>
                    </div>

                    {/* Password Input */}
                    <div className={`relative !mb-6 input-wrapper ${formData.password || focusedField === 'password' ? 'input-active' : ''}`}>
                        <input
                            type={showPassword ? 'text' : 'password'}
                            id="password"
                            name="password"
                            ref={passwordInputRef}
                            className={`input-field border-2 rounded-xl !py-3 !px-4 w-full
                                       transition-all duration-300 ease-in-out outline-none bg-transparent pr-10
                                       ${focusedField === 'password' ? 'border-red-500 ring-3 ring-red-200' : 'border-gray-300'}`}
                            placeholder=" "
                            value={formData.password}
                            onChange={handleChange}
                            onFocus={handleFocus}
                            onBlur={handleBlur}
                            disabled={isLoading === true ?true : false}
                        />
                        <label htmlFor="password">
                            Password
                        </label>
                        <button
                            type="button"
                            onMouseDown={preventBlur} // Add this to prevent blur
                            onClick={togglePasswordVisibility}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                        >
                             {showPassword ? <FaEyeSlash /> : <FaEye />}
                        </button>
                    </div>
                    <span  className=" cursor-pointer !text-red-500 hover:!text-red-700 !font-medium !transition-colors !duration-200" onClick={forgotPassword} >Forgot Password?</span>
                  
                    <button type="submit"
                            className="bg-red-500 text-white rounded-xl !py-3 !px-6 font-semibold w-full text-lg !mt-6
                                       transition-all duration-300 ease-in-out shadow-lg shadow-red-500/30
                                       hover:bg-red-600 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-red-500/40
                                       active:translate-y-0 active:shadow-md">
                         {
                               isLoading === true ?
                                 <CircularProgress color="inherit" />
                                 :
                                'Login'
                       
                         }
                                              
                    </button>
                </form>

                {/* Separator */}
                <div className="flex items-center my-6">
                    <div className="flex-grow border-t border-gray-300"></div>
                    <span className="flex-shrink mx-4 text-gray-500 text-sm">OR</span>
                    <div className="flex-grow border-t border-gray-300"></div>
                </div>

                {/* Google Sign-up Button */}
                <button
                    type="button"
                    onClick={handleGoogleLogin}
                    className="bg-white text-gray-700 border border-gray-300 rounded-xl !py-3 !px-6 font-semibold w-full text-lg
                               flex items-center justify-center gap-3
                               transition-all duration-300 ease-in-out shadow-md
                               hover:bg-gray-50 hover:shadow-lg hover:-translate-y-0.5
                               active:translate-y-0 active:shadow-sm"
                >
                    <i className="fab fa-google text-red-500 text-xl"></i> {/* Google icon */}
                    Sign in with Google
                </button>

                <p className="text-center text-gray-600 text-sm !mt-6">
                    Don't have an account? <Link to="/register" className="text-red-500 hover:text-red-700 font-medium transition-colors duration-200">Sign Up</Link>
                    <span className="mx-2">|</span> {/* Separator */}
                    <Link to="/forgotPass" className="text-red-500 hover:text-red-700 font-medium transition-colors duration-200">Forgot Password?</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;