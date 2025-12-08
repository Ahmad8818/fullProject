import React, { useState, useEffect, useRef, useContext } from 'react';
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import CircularProgress from '@mui/material/CircularProgress';
import { postData } from '../../utils/api';
import "./Style.css"
import { Link, useNavigate } from 'react-router-dom';
import { myContext } from '../../App';
const ForgotPass = () => {
const [error,setError]=useState(false)
const email = localStorage.getItem("userEmail")
const context = useContext(myContext)
const navigate = useNavigate()
const [isLoading, setIsLoding] = useState(false);

    const [formData, setFormData] = useState({
       
        email: email,
        newPassword: '',
        confirmPassword: ''
    });

    //  password visibility
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    // State to track focus for each input field
    const [focusedFields, setFocusedFields] = useState({
        email: false,
        newPassword: false,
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
const validValue = Object.values(formData).every(el =>el)
    const handleFocus = (e) => {
        const { name } = e.target;
        setFocusedFields(prev => ({ ...prev, [name]: true }));
    };

    const handleBlur = (e) => {
        const { name } = e.target;
        setFocusedFields(prev => ({ ...prev, [name]: false }));
    };

    //  password visibility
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

    // Handle form submission (currently just logs data)
    // const handleSubmit =  (e) => {
    //     e.preventDefault();

    //     setIsLoding(true)
    //         if( formData.email === "" ){
    //             context.alertBox("error","please enter email")
    //             setIsLoding(false)
    //              return flase
    
    
    //         }
    //          if(formData.newPassword <6  ){
    //             context.alertBox("error","please enter password at least 6 digit")
    //                 setIsLoding(false)
    //              return flase
    //         }
    //         if( formData.confirmPassword !== formData.newPassword ){
    //             context.alertBox("error"," confirmPassword not match")
    //             setIsLoding(false)
    //              return false
    //         }
            
    //         postData(`/api/user/forgetResetPassword ` ,formData).then((res)=>{
    
    //             console.log(res)
    //             localStorage.removeItem("userEmail")
    //             localStorage.removeItem("actionType")
    //             if(res?.error !== true){
    //             setIsLoding(false)
    //             context.alertBox("success", res?.message);
    //             localStorage.setItem("userEmail",formData.email)
               
    //             navigate("/login")
    //             }else{
    //                 context.alertBox("error", res?.message);
    //                 setIsLoding(false)
    //             }
    //         })


        
    // };
const handleSubmit = async (e) => {  // test
  e.preventDefault();
  setIsLoding(true);

  try {
    // Validation
    if (formData.email === "") {
      context.alertBox("error", "Please enter email");
      return;
    }

    if (formData.newPassword.length < 6) {
      context.alertBox("error", "Password must be at least 6 characters");
      return;
    }

    if (formData.confirmPassword !== formData.newPassword) {
      context.alertBox("error", "Confirm password does not match");
      return;
    }

    // API call
    const res = await postData(`/api/user/forgetResetPassword`, formData);
    console.log(res);

    localStorage.removeItem("userEmail");
    localStorage.removeItem("actionType");

    if (res?.error !== true) {
      context.alertBox("success", res?.message);
      localStorage.setItem("userEmail", formData.email);
      navigate("/login");
    } else {
      context.alertBox("error", res?.message || "Failed to reset password");
    }

  } catch (error) {
    console.error("Reset Password Error:", error);
    context.alertBox("error", "Something went wrong. Please try again.");
  } finally {
    setIsLoding(false);
  }
};

    return (
       
        <div className="font-inter bg-gray-100 flex items-center justify-center min-h-screen !p-4">
            
            <div className="card bg-white rounded-3xl shadow-xl overflow-hidden
                            transform transition-all duration-500 ease-out
                            hover:-translate-y-2 hover:shadow-2xl
                            w-full max-w-md !p-8 !space-y-6">

                <h2 className="text-4xl font-bold text-center text-gray-700 !mb-8">Forgot Password</h2>

                <form className="!space-y-6" onSubmit={handleSubmit}>
                   

                    {/* Email Input */}
                    <div className={`relative !mb-6 input-wrapper ${formData.email || focusedFields.email ? 'input-active' : ''}`}>
                        <input
                            type="email"
                            id="email"
                            name="email"
                             disabled={isLoading === true ? true : false}

                            className={`input-field border-2 rounded-xl !py-3 !px-4 w-full
                                       transition-all duration-300 ease-in-out outline-none bg-transparent
                                       ${focusedFields.email ? 'border-red-500 ring-3 ring-red-200' : 'border-gray-300'}`}
                            placeholder=" "
                            value={formData.email}
                            onChange={handleChange}
                            onFocus={handleFocus}
                            onBlur={handleBlur}
                        />
                         

                        <label htmlFor="email">
                            Email Address
                        </label>
                    </div>

                    {/* Password Input */}
                    <div className={`relative !mb-6 input-wrapper ${formData.newPassword || focusedFields.newPassword ? 'input-active' : ''}`}>
                        <input
                            type={showPassword ? 'text' : 'password'}
                            id="password"
                            name="newPassword"
                            ref={passwordInputRef}
                            className={`input-field border-2 rounded-xl !py-3 !px-4 w-full
                                       transition-all duration-300 ease-in-out outline-none bg-transparent pr-10
                                       ${focusedFields.password ? 'border-red-500 ring-3 ring-red-200' : 'border-gray-300'}`}
                            placeholder=" "
                            disabled={isLoading === true ? true : false}
                            value={formData.newPassword}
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

                           
                            {/* <i className={showPassword ? 'fas fa-eye-slash' : 'fas fa-eye'}></i> */}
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
                            disabled={isLoading === true ? true : false}
                            value={formData.confirmPassword}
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

                        </button>
                    </div>

                    <button type="submit"
                            className="bg-red-500 text-white rounded-xl !py-3 !px-6 font-semibold w-full text-lg !mt-8
                                       transition-all duration-300 ease-in-out shadow-lg shadow-red-500/30
                                       hover:bg-red-600 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-red-500/40
                                       active:translate-y-0 active:shadow-md">
                         {
                             isLoading === true ?
                                 <CircularProgress color="inherit" />
                             :
                                'Change Password'
                        
                        }
                        
                    </button>
                </form>

                {/* <p className="text-center text-gray-600 text-sm !mt-6">
                    Already have an account? <a href="#" className="text-red-500 hover:text-red-700 font-medium transition-colors duration-200">Log In</a>
                       
                </p> */}
            </div>
        </div>
    );
};

export default ForgotPass;