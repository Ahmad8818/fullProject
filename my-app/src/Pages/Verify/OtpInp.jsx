import React, { useState, useRef, useEffect } from 'react';



const OtpInp = ({ length = 6, otp, onChange }) => {
  const inputRefs = useRef([]);

  // Focus the first input field when the component mounts
  useEffect(() => {
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  const handleChange = (e, index) => {
    const value = e.target.value;
    // Allow only single digits (0-9)
    if (/[^0-9]/.test(value)) return;

    const newOtp = otp.split('');
    newOtp[index] = value;
    onChange(newOtp.join(''));

    // Move to the next input field if a digit is entered and it's not the last input
    if (value && index < length - 1) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    // Move to the previous input field on backspace if the current input is empty
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  return (
    <div className="flex justify-center gap-2 md:gap-3 !mt-5">
      {Array.from({ length }).map((_, index) => (
        <input
          key={index}
          type="text"
          maxLength="1"
          value={otp[index] || ''}
          onChange={(e) => handleChange(e, index)}
          onKeyDown={(e) => handleKeyDown(e, index)}
          ref={(el) => (inputRefs.current[index] = el)}
          className="w-11 h-14 md:w-14 md:h-16 text-2xl md:text-3xl text-center border-2 border-gray-300 rounded-lg outline-none focus:border-blue-500 focus:shadow-outline transition-all duration-200 ease-in-out font-inter"
          style={{ fontFamily: 'Inter, sans-serif' }}
        />
      ))}
    </div>
  );
};
export default OtpInp;