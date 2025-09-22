import React, { useState, useEffect, useRef } from 'react';
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";

import "./Style.css"
import { Link } from 'react-router-dom';
import { Button } from '@mui/material';
const Register = ({onLogin}) => {
const emailRegex=/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
  const [error,setError]=useState(false)


    // State to manage form input values
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    //  password visibility
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    // State to track focus for each input field
    const [focusedFields, setFocusedFields] = useState({
        username: false,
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

    // Handle form submission (currently just logs data)
    const handleSubmit =  (e) => {
        e.preventDefault();
 const { username, email, password, confirmPassword } = formData;

    
     


        console.log('Form submitted:', formData);
        // Using a custom modal or message box instead of alert() as per instructions
        const messageBox = document.createElement('div');
        messageBox.className = 'fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50';
        messageBox.innerHTML = `
            <div class="bg-white p-6 rounded-lg shadow-xl text-center">
                <p class="text-lg font-semibold mb-4">Registration form submitted!</p>
                <p class="text-gray-700 mb-4">Check console for data.</p>
                <button class="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-200" onclick="this.closest('.fixed').remove()">
                    OK
                </button>
            </div>
        `;
        document.body.appendChild(messageBox);
    };

    return (
       
        <div className="font-inter bg-gray-100 flex items-center justify-center min-h-screen !p-4">
            
            <div className="card bg-white rounded-3xl shadow-xl overflow-hidden
                            transform transition-all duration-500 ease-out
                            hover:-translate-y-2 hover:shadow-2xl
                            w-full max-w-md !p-8 !space-y-6">

                <h2 className="text-4xl font-bold text-center text-gray-800 !mb-6">Register</h2>

                <form className="!space-y-6" onSubmit={handleSubmit}>
                    {/* Username Input */}
                    <div className={`relative !mb-6 input-wrapper ${formData.username || focusedFields.username ? 'input-active' : ''}`}>
                        <input
                            type="text"
                            id="username"
                            name="username"
                            className={`input-field border-2 rounded-xl !py-3 !px-4 w-full
                                       transition-all duration-300 ease-in-out outline-none bg-transparent
                                       ${focusedFields.username ? 'border-red-500 ring-3 ring-red-200' : 'border-gray-300'}`}
                            placeholder=" "
                            value={formData.username}
                            onChange={handleChange}
                            onFocus={handleFocus}
                            onBlur={handleBlur}
                        />
                         
                        <label htmlFor="username">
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

                            {/* <i className={showConfirmPassword ? 'fas fa-eye-slash' : 'fas fa-eye'}></i> */}
                        </button>
                    </div>

                    <button type="submit"
                            className="bg-red-500 text-white rounded-xl !py-3 !px-6 font-semibold w-full text-lg !mt-8
                                       transition-all duration-300 ease-in-out shadow-lg shadow-red-500/30
                                       hover:bg-red-600 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-red-500/40
                                       active:translate-y-0 active:shadow-md">
                        Create Account
                    </button>
                </form>

                <p className="text-center text-gray-600 text-sm !mt-6">
                    Already have an account? <Button onClick={onLogin} className="!text-red-500 !hover:text-red-700 font-medium transition-colors duration-200">Log In</Button>
                       
                </p>
            </div>
        </div>
    );
};

export default Register;