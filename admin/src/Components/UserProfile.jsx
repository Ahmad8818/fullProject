import React, { useState } from 'react';

const UserProfile = () => {
  const [name, setName] = useState('m'); // Initial value from image
  const [email, setEmail] = useState('rudetyqy@cyclelove.cc'); // Initial value from image
  const [phone, setPhone] = useState(''); // Assuming phone is empty initially
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState({ flag: '🇮🇳', code: '+91' }); // Default to India

  // Example list of countries (you can expand this)
  const countries = [
    { flag: '🇺🇸', code: '+1', name: 'United States' },
    { flag: '🇨🇦', code: '+1', name: 'Canada' },
    { flag: '🇬🇧', code: '+44', name: 'United Kingdom' },
    { flag: '🇦🇺', code: '+61', name: 'Australia' },
    { flag: '🇮🇳', code: '+91', name: 'India' },
    { flag: '🇩🇪', code: '+49', name: 'Germany' },
    { flag: '🇫🇷', code: '+33', name: 'France' },
    { flag: '🇯🇵', code: '+81', name: 'Japan' },
    { flag: '🇨🇳', code: '+86', name: 'China' },
  ];

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    // In a real application, you would send this data to your backend
    console.log('Updating profile:', { name, email, phone, countryCode: selectedCountry.code });
    // You might also show a success message or handle errors here
    // Using alert for demonstration, replace with custom modal
    // IMPORTANT: Avoid using alert() in production React apps for better UX
    alert('Profile updated successfully!');
  };

  const handleChangePassword = () => {
    // In a real application, this would navigate to a change password page or open a modal
    console.log('Navigating to change password...');
    // Using alert for demonstration, replace with custom modal
    // IMPORTANT: Avoid using alert() in production React apps for better UX
    alert('Redirecting to change password page!');
  };

  const toggleCountryDropdown = () => {
    setShowCountryDropdown(!showCountryDropdown);
  };

  const handleCountrySelect = (country) => {
    setSelectedCountry(country);
    setShowCountryDropdown(false); // Close dropdown after selection
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 !p-4">
      <div className="bg-white rounded-lg shadow-xl !p-6 md:!p-8 w-full max-w-2xl">
        {/* Header */}
        <div className="flex justify-between items-center !mb-6 border-b !pb-4">
          <h2 className="text-2xl font-bold text-gray-800">User Profile</h2>
          <button
            onClick={handleChangePassword}
            className="text-blue-600 hover:text-blue-800 font-semibold text-sm transition-colors duration-200"
          >
            CHANGE PASSWORD
          </button>
        </div>

        {/* Profile Image Section */}
        <div className="flex items-center !mb-8">
          <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-gray-300 flex-shrink-0">
            {/* Placeholder image based on the provided image */}
            <img
              src="https://placehold.co/96x96/000000/FFFFFF?text=User"
              alt="User Avatar"
              className="w-full h-full object-cover"
              onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/96x96/cccccc/333333?text=N/A'; }}
            />
          </div>
          <div className="ml-6">
            {/* You could add a "Change Photo" button here if needed */}
          </div>
        </div>

        {/* Profile Form */}
        <form onSubmit={handleUpdateProfile}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 !mb-8">
            {/* Name Field */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 !mb-1">
                Name
              </label>
              <input
                type="text"
                id="name"
                className="mt-1 block w-full !px-4 !py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 !mb-1">
                Email
              </label>
              <input
                type="email"
                id="email"
                className="!mt-1 block w-full !px-4 !py-2 border border-gray-300 rounded-md shadow-sm bg-gray-50 cursor-not-allowed sm:text-sm"
                value={email}
                readOnly // Email is often read-only for profile updates
              />
            </div>

            {/* Phone Number Field (with country code selector) */}
            <div className="col-span-1 md:col-span-2 relative"> {/* Added relative for dropdown positioning */}
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 !mb-1">
                Phone Number
              </label>
              <div className="relative !mt-1 flex rounded-md shadow-sm">
                <button
                  type="button" // Important to prevent form submission
                  onClick={toggleCountryDropdown}
                  className="inline-flex items-center !px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-500 text-sm cursor-pointer hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                  aria-haspopup="true"
                  aria-expanded={showCountryDropdown ? "true" : "false"}
                >
                  {selectedCountry.flag} {selectedCountry.code}
                </button>
                <input
                  type="tel"
                  id="phone"
                  className="flex-1 block w-full rounded-none rounded-r-md !px-4 !py-2 border border-gray-300 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g., 1234567890"
                />
              </div>

              {/* Country Dropdown */}
              {showCountryDropdown && (
                <div className="absolute z-10 !mt-1 w-48 bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 max-h-60 overflow-y-auto">
                  <ul role="menu" aria-orientation="vertical" aria-labelledby="country-code-button">
                    {countries.map((country, index) => ( // Added index here
                      <li key={country.name} className="cursor-pointer"> {/* Changed key to country.name */}
                        <button
                          type="button"
                          onClick={() => handleCountrySelect(country)}
                          className="block w-full text-left !px-4 !py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-colors duration-150"
                          role="menuitem"
                        >
                          {country.flag} {country.name} ({country.code})
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Update Profile Button */}
          <div className="flex justify-center">
            <button
              type="submit"
              className="w-full md:w-auto !px-8 !py-3 bg-blue-600 text-white font-bold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200 uppercase"
            >
              UPDATE PROFILE
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserProfile;
