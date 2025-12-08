import React, { useState, useEffect, useRef, useContext } from 'react';
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import CircularProgress from '@mui/material/CircularProgress';
import "./Style.css"
import { Link, useNavigate } from 'react-router-dom';
import { postData } from '../../utils/api';
import { myContext } from '../../App';
import { getAuth, signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { fireBaseApp } from '../../fireBase';
const auth = getAuth(fireBaseApp);
const googleProvider = new GoogleAuthProvider();
const Register = () => {
const emailRegex=/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
  const [error,setError]=useState(false)
const context = useContext(myContext)
const navigate = useNavigate()
    // State to manage form input values
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    //  password visibility
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
      const [isLoading, setIsLoding] = useState(false);
    
    // State to track focus for each input field
    const [focusedFields, setFocusedFields] = useState({
        name: false,
        email: false,
        password: false,
        confirmPassword: false
    });
    // Refs for password input fields to control cursor position
    const passwordInputRef = useRef(null);
    const confirmPasswordInputRef = useRef(null);
    // Handle input changes and update state
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevData => ({
            ...prevData,
            [name]: value
        }));
    };
    const validValue = Object.values(formData).every(el => el)
    // Handle input focus
    const handleFocus = (e) => {
        const { name } = e.target;
        setFocusedFields(prev => ({ ...prev, [name]: true }));
    };
    // Handle input blur
    const handleBlur = (e) => {
        const { name } = e.target;
        setFocusedFields(prev => ({ ...prev, [name]: false }));
    };
    // Toggle password visibility
    const togglePasswordVisibility = (field) => {
        let inputRef;
        if (field === 'password') {
            setShowPassword(prev => !prev);
            inputRef = passwordInputRef;
        } else if (field === 'confirmPassword') {
            setShowConfirmPassword(prev => !prev);
            inputRef = confirmPasswordInputRef;
        }
        // Capture current cursor position BEFORE type change
        const currentCursorPos = inputRef.current ? inputRef.current.selectionStart : 0;
        // Use requestAnimationFrame to ensure the DOM update (type change) has occurred
        // before trying to set the selection range.
        requestAnimationFrame(() => {
            if (inputRef.current) {
                const input = inputRef.current;
                input.focus(); // Ensure input is focused
                // Set cursor to the previously captured position
                input.setSelectionRange(currentCursorPos, currentCursorPos);
            }
        });
    };

    // Prevent input blur when hide/show button is clicked
    const preventBlur = (e) => {
        e.preventDefault(); // This stops the input from losing focus
    };
//todo:test
// REGISTER FORM SUBMIT
const handleSubmit = async (e) => {
  e.preventDefault();
  setIsLoding(true);

  try {
    // Validation
    if (!formData?.name || formData.name.length < 3) {
      context.alertBox("error", "Please enter full name");
      return;
    }

    if (!emailRegex.test(formData?.email)) {
      context.alertBox("error", "Please enter a valid email");
      return;
    }

    if (!formData?.password || formData.password.length < 5) {
      context.alertBox("error", "Password must be at least 5 characters");
      return;
    }

    if (formData.confirmPassword !== formData.password) {
      context.alertBox("error", "Confirm password does not match");
      return;
    }

    // API call
    const res = await postData("/api/user/register", formData);
    console.log(res);

    if (res?.error !== true) {
      context.alertBox("success", res?.message);
      localStorage.setItem("userEmail", formData.email);
      localStorage.setItem("userName", formData.name);
      setFormData({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });
      navigate("/verify");
    } else {
      context.alertBox("error", res?.message || "Registration failed");
    }

  } catch (error) {
    console.error("Registration Error:", error);
    context.alertBox("error", "Something went wrong during registration");
  } finally {
    setIsLoding(false);
  }

  console.log("Form submitted:", formData);
};

// GOOGLE SIGN-UP / LOGIN
const handleGoogleLogin = async () => {
  setIsLoding(true);

  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;

    const field = {
      name: user.providerData[0].displayName,
      email: user.providerData[0].email,
      password: null,
      avatar: user.providerData[0].photoURL,
      mobile: user.providerData[0].phoneNumber,
    };

    const res = await postData("/api/user/authWithGoogle", field);
    console.log(res);

    if (res?.error !== true) {
      context.alertBox("success", res?.message);
      localStorage.setItem("userEmail", field.email);
      localStorage.setItem("userName", field.name);
      localStorage.setItem("accessToken", res?.data?.accessToken);
      localStorage.setItem("refreshToken", res?.data?.refreshToken);
      context?.setIsLogin(true);
      navigate("/");
    } else {
      context.alertBox("error", res?.message || "Google login failed");
    }

  } catch (error) {
    console.error("Google login error:", error);
    context.alertBox("error", "Something went wrong with Google login");
  } finally {
    setIsLoding(false);
  }

  console.log("Google Sign-up/Login clicked!");
};

    // Handle form submission (currently just logs data)
//     const handleSubmit =  (e) => {
//         e.preventDefault();
//            setIsLoding(true)
//         if( formData.name.length<3 ){
//             context.alertBox("error","please enter fullName")
//             setIsLoding(false)
//              return flase
//         }
//          if(!emailRegex.test(formData.email) ){
//             context.alertBox("error","please enter email")
//                 setIsLoding(false)
//              return false
//         }
//          if( formData.password.length < 5){
//             context.alertBox("error","please enter password")
//             setIsLoding(false)
//              return flase
//         }
//         if( formData.confirmPassword!==formData.password ){
//             context.alertBox("error","please confirmpassword not match")
//             setIsLoding(false)
//              return false
//         }
        
//         postData("/api/user/register",formData).then((res)=>{

//             console.log(res)
//             if(res?.error !== true){
//             setIsLoding(false)
//             context.alertBox("success", res?.message);
//             localStorage.setItem("userEmail",formData.email)
//             localStorage.setItem("userName",formData.name)
//             setFormData({
//                 name:"",
//                 email:"",
//                 password:"",
//             confirmPassword:""
//             })
//             navigate("/verify")
//             }else{
//                 context.alertBox("error", res?.message);
//                 setIsLoding(false)
//             }
            
//         })
        
// //  const { name, email, password, confirmPassword } = formData;

    
     


//         console.log('Form submitted:', formData);
      
//      };
// const handleGoogleLogin = () => {
//     signInWithPopup(auth, googleProvider)
//   .then((result) => {
//     // This gives you a Google Access Token. You can use it to access the Google API.
//     const credential = GoogleAuthProvider.credentialFromResult(result);
//     const token = credential.accessToken;
//     // The signed-in user info.
//     const user = result.user;
//     const field={
//         name: user.providerData[0].displayName,
//         email: user.providerData[0].email,
//         password:null,
//         avatar:user.providerData[0].photoURL,
//         mobile:user.providerData[0].phoneNumber,
//         // signUpWithGoogle:true,
//     }

//       postData("/api/user/authWithGoogle",field).then((res)=>{

//             console.log(res)
//             if(res?.error !== true){
//             setIsLoding(false)
//             context.alertBox("success", res?.message);
//             localStorage.setItem("userEmail",field.email)
//             localStorage.setItem("userName",field.name)
//             localStorage.setItem("accessToken",res?.data?.accessToken)
//             localStorage.setItem("refreshToken",field.res?.data?.refreshToken)
//             context?.setIsLogin(true)


            
//             navigate("/")
//             }else{
//                 context.alertBox("error", res?.message);
//                 setIsLoding(false)
//             }
            
//         })
//     console.log(user)
//     // IdP data available using getAdditionalUserInfo(result)
//     // ...
//   }).catch((error) => {
//     // Handle Errors here.
//     const errorCode = error.code;
//     const errorMessage = error.message;
//     // The email of the user's account used.
//     const email = error.customData.email;
//     // The AuthCredential type that was used.
//     const credential = GoogleAuthProvider.credentialFromError(error);
//     // ...
//   });    





//         console.log('Google Sign-up/Login clicked!');
        
//     };
    return (
       
        <div className="font-inter bg-gray-100 flex items-center justify-center min-h-screen !p-4">
            
            <div className="card bg-white rounded-3xl shadow-xl overflow-hidden
                            transform transition-all duration-500 ease-out
                            hover:-translate-y-2 hover:shadow-2xl
                            w-full max-w-md !p-8 !space-y-6">

                <h2 className="text-4xl font-bold text-center text-gray-800 !mb-6">Register</h2>

                <form className="!space-y-6" onSubmit={handleSubmit}>
                    {/* Username Input */}
                    <div className={`relative !mb-6 input-wrapper ${formData.name || focusedFields.name ? 'input-active' : ''}`}>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            className={`input-field border-2 rounded-xl !py-3 !px-4 w-full
                                       transition-all duration-300 ease-in-out outline-none bg-transparent
                                       ${focusedFields.name ? 'border-red-500 ring-3 ring-red-200' : 'border-gray-300'}`}
                            placeholder=" "
                            value={formData.name}
                            disabled={isLoading === true ?true : false}
                            onChange={handleChange}
                            onFocus={handleFocus}
                            onBlur={handleBlur}
                        />
                         
                        <label htmlFor="name">
                            Username
                        </label>
                    </div>

                    {/* Email Input */}
                    <div className={`relative !mb-6 input-wrapper ${formData.email || focusedFields.email ? 'input-active' : ''}`}>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            className={`input-field border-2 rounded-xl !py-3 !px-4 w-full
                                       transition-all duration-300 ease-in-out outline-none bg-transparent
                                       ${focusedFields.email ? 'border-red-500 ring-3 ring-red-200' : 'border-gray-300'}`}
                            placeholder=" "
                            value={formData.email}
                            disabled={isLoading === true ? true : false}
                            onChange={handleChange}
                            onFocus={handleFocus}
                            onBlur={handleBlur}
                        />
                         

                        <label htmlFor="email">
                            Email Address
                        </label>
                    </div>

                    {/* Password Input */}
                    <div className={`relative !mb-6 input-wrapper ${formData.password || focusedFields.password ? 'input-active' : ''}`}>
                        <input
                            type={showPassword ? 'text' : 'password'}
                            id="password"
                            name="password"
                            ref={passwordInputRef}
                            className={`input-field border-2 rounded-xl !py-3 !px-4 w-full
                                       transition-all duration-300 ease-in-out outline-none bg-transparent pr-10
                                       ${focusedFields.password ? 'border-red-500 ring-3 ring-red-200' : 'border-gray-300'}`}
                            placeholder=" "
                            value={formData.password}
                            disabled={isLoading === true ?true : false}
                            onChange={handleChange}
                            onFocus={handleFocus}
                            onBlur={handleBlur}
                        />
                        

                        <label htmlFor="password">
                            Password
                        </label>
                        <button
                            type="button"
                            onMouseDown={preventBlur} // Add this to prevent blur
                            onClick={() => togglePasswordVisibility('password')}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                        >
                             {showPassword ? <FaEyeSlash /> : <FaEye />}

                           
                        </button>
                    </div>

                    {/* Confirm Password Input */}
                    <div className={`relative !mb-6 input-wrapper ${formData.confirmPassword || focusedFields.confirmPassword ? 'input-active' : ''}`}>
                        <input
                            type={showConfirmPassword ? 'text' : 'password'}
                            id="confirm-password"
                            name="confirmPassword"
                            ref={confirmPasswordInputRef}
                            className={`input-field border-2 rounded-xl !py-3 !px-4 w-full
                                       transition-all duration-300 ease-in-out outline-none bg-transparent pr-10
                                       ${focusedFields.confirmPassword ? 'border-red-500 ring-3 ring-red-200' : 'border-gray-300'}`}
                            placeholder=" "
                            value={formData.confirmPassword}
                            disabled={isLoading === true ?true : false}
                            onChange={handleChange}
                            onFocus={handleFocus}
                            onBlur={handleBlur}
                        />
                         

                        <label htmlFor="confirm-password">
                            Confirm Password
                        </label>
                        <button
                            type="button"
                            onMouseDown={preventBlur} // Add this to prevent blur
                            onClick={() => togglePasswordVisibility('confirmPassword')}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
                            aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                        >
                             {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}

                            {/* <i className={showConfirmPassword ? 'fas fa-eye-slash' : 'fas fa-eye'}></i> */}
                        </button>
                    </div>

                    <button type="submit"
                    disabled={!validValue}
                            className="bg-red-500 text-white rounded-xl !py-3  font-semibold w-full text-lg !mt-8
                                       transition-all duration-300 ease-in-out shadow-lg shadow-red-500/30
                                       hover:bg-red-600 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-red-500/40
                                       active:translate-y-0 active:shadow-md flex gap-3 items-center justify-center">
                          {
                            isLoading === true ?
                          <CircularProgress color="inherit" />
                        :
                        'Create Account'

                          }
                       
                    </button>
                </form>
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
                    Already have an account? <Link to="/login" className="text-red-500 hover:text-red-700 font-medium transition-colors duration-200">Log In</Link>
                       
                </p>
            </div>
        </div>
    );
};

export default Register;