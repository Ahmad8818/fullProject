import React, { useState, useRef, useEffect, useContext } from 'react';
import { FaEye,FaEyeSlash } from "react-icons/fa";
import "./Style.css"
// import { Link, useNavigate } from 'react-router-dom';
// import { myContext } from '../../App';
import { Button } from '@mui/material';
// Main App component
const Login = ({ onSingup, onForgotPass, onVerify, onLoginSuccess }) => {
    const [formData, setFormData] = useState({
        email: '', // Or username
        password: ''
    });

    // State to manage password visibility
    const [showPassword, setShowPassword] = useState(false);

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

    // Prevent input blur when hide/show button is clicked
    const preventBlur = (e) => {
        e.preventDefault(); // This stops the input from losing focus
    };

    // Handle form submission (currently just logs data)
    const handleSubmit = (e) => {
        e.preventDefault();
         console.log('Login form submitted:', formData);
         if (formData.email && formData.password) {
      // ✅ Simulate successful login
      onLoginSuccess();
    } else {
      alert("Please enter credentials");
    }
        // Using a custom modal or message box instead of alert() as per instructions
        // const messageBox = document.createElement('div');
        // messageBox.className = 'fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50';
        // messageBox.innerHTML = `
        //     <div class="bg-white !p-6 rounded-lg shadow-xl text-center">
        //         <p class="text-lg font-semibold !mb-4">Login form submitted!</p>
        //         <p class="text-gray-700 !mb-4">Check console for data.</p>
        //         <button class="bg-red-500 hover:bg-red-600 text-white font-bold !py-2 !px-4 rounded-lg transition-colors duration-200" onclick="this.closest('.fixed').remove()">
        //             OK
        //         </button>
        //     </div>
        // `;
        // document.body.appendChild(messageBox);
    };

    // Handle Google Sign-up/Login
    const handleGoogleLogin = () => {
        
        console.log('Google Sign-up/Login clicked!');
        // Implement Google OAuth logic here
        const messageBox = document.createElement('div');
        messageBox.className = 'fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50';
        messageBox.innerHTML = `
            <div class="bg-white p-6 rounded-lg shadow-xl text-center">
                <p class="text-lg font-semibold mb-4">Google Sign-up/Login functionality would go here!</p>
                <button class="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-200" onclick="this.closest('.fixed').remove()">
                    OK
                </button>
            </div>
        `;
        document.body.appendChild(messageBox);
    };


     const forgotPassword = ()=>
        {
            if (formData.email )
            {
                onVerify();
                
            // context.openAlertBox("success","OTP Send");
            // navigate("/verify")
               
            }else{alert("plese add email")}
        }
    // const forgotPassword = useEffect(()=>
    //     {
    //         navigate.push('/verify')
    //     })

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
                    <span  className=" cursor-pointer !text-red-500 hover:!text-red-700 !font-medium !transition-colors !duration-200" 
                    onClick={forgotPassword} >Forgot Password?</span>                  
                    <button type="submit"
                            className="bg-red-500 text-white rounded-xl !py-3 !px-6 font-semibold w-full text-lg !mt-6
                                       transition-all duration-300 ease-in-out shadow-lg shadow-red-500/30
                                       hover:bg-red-600 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-red-500/40
                                       active:translate-y-0 active:shadow-md">
                        Login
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
                    Don't have an account?
                     <Button  className="!text-red-500 !hover:text-red-700 font-medium transition-colors duration-200"
                     onClick={onSingup}>
                        Sign Up
                    </Button>
                    <span className="!mx-2">|</span> {/* Separator */}
                    <Button   className="!text-red-500 !hover:text-red-700 font-medium transition-colors duration-200"
                    onClick={forgotPassword}>Forgot Password?</Button>
                </p>
            </div>
        </div>
    );
};

export default Login;