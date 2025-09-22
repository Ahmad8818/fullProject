import React, { useState } from 'react';
import {
  TextField,
  Button,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
  IconButton,
  Select,
  MenuItem,
  Box, // Using Box from MUI for flexible containers
} from '@mui/material';
import { FaFlag } from 'react-icons/fa'; // A generic flag icon from react-icons

function AddAddress() {

// const [toggleCloseAddress ,setToggleCloseAddress] = useState(true) 
  const [addressLine1, setAddressLine1] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [pincode, setPincode] = useState('');
  const [country, setCountry] = useState('');
  const [landmark, setLandmark] = useState('');
  const [addressType, setAddressType] = useState('Home'); // Default to Home
  const [phoneCode, setPhoneCode] = useState('+91'); // Default to +92 for Pakistan

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here, e.g., send data to an API
    console.log({
      addressLine1,
      city,
      state,
      pincode,
      country,
      landmark,
      addressType,
      phoneCode,
    });

    alert('Address Saved! Check console for data.');
     
    
  };
  
  

  return (
    <Box
      className="relative w-full  !p-6 bg-white shadow-xl rounded-lg "
      sx={{
        // MUI's sx prop can be used for more specific overrides or complex styles
        // that might be harder to achieve directly with simple Tailwind classes on MUI components.
        // For example, if you need a specific border or more complex sizing.
        // Here, we primarily rely on Tailwind classes in `className`.
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)', // Tailwind shadow-md
        borderRadius: '0.5rem', // Tailwind rounded-lg
      }}
    >
      {/* <IconButton
        aria-label="close"
        onClick={() => console.log('Close button clicked')} // Add actual close logic
        className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
      >
        
      </IconButton> */}
      
      

      <form onSubmit={handleSubmit} noValidate className="!space-y-4  !mt-5">
        <TextField
          margin="none" // Override default MUI margin
          fullWidth
          id="addressLine1"
          label="Address Line 1"
          name="addressLine1"
          autoComplete="address-line1"
          value={addressLine1}
          onChange={(e) => setAddressLine1(e.target.value)}
          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full !p-2.5"
          InputLabelProps={{ shrink: true }} // Ensures label stays above input on focus
        />
        <TextField
          margin="none"
          fullWidth
          id="city"
          label="City"
          name="city"
          autoComplete="address-level2"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full !p-2.5"
          InputLabelProps={{ shrink: true }}
        />
        <TextField
          margin="none"
          fullWidth
          id="state"
          label="State"
          name="state"
          autoComplete="address-level1"
          value={state}
          onChange={(e) => setState(e.target.value)}
          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full !p-2.5"
          InputLabelProps={{ shrink: true }}
        />
        <TextField
          margin="none"
          fullWidth
          id="pincode"
          label="Pincode"
          name="pincode"
          autoComplete="postal-code"
          value={pincode}
          onChange={(e) => setPincode(e.target.value)}
          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full !p-2.5"
          InputLabelProps={{ shrink: true }}
        />
        <TextField
          margin="none"
          fullWidth
          id="country"
          label="Country"
          name="country"
          autoComplete="country-name"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full !p-2.5"
          InputLabelProps={{ shrink: true }}
        />

        {/* Phone number section */}
        <div className="flex items-center !space-x-2">
          <div className="flex items-center border border-gray-300 rounded-lg !p-2 bg-gray-50 text-gray-900 text-sm">
            <FaFlag className="!mr-2 text-xl text-green-600" /> {/* Indian flag simulation */}
            <Select
              value={phoneCode}
              onChange={(e) => setPhoneCode(e.target.value)}
              disableUnderline // Removes the default Material-UI underline
              variant="standard" // Required for disableUnderline
              sx={{
                '& .MuiInputBase-input': { padding: '0 !important' },
                '& .MuiSelect-select': { minWidth: 'auto !important' },
                // Override Material-UI's default padding for cleaner integration with Tailwind
              }}
              className="focus:ring-blue-500 focus:border-blue-500"
            >
              <MenuItem value="+91">+92</MenuItem>
              <MenuItem value="+1">+1</MenuItem>
              {/* Add more phone codes as needed */}
            </Select>
          </div>
          {/*  phone number input   */}
          <TextField
            margin="none"
            fullWidth
            id="phoneNumber"
            label="Phone Number"
            name="phoneNumber"
            autoComplete="tel"
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full !p-2.5"
            InputLabelProps={{ shrink: true }}
          />
        </div>


        <TextField
          margin="none"
          fullWidth
          id="landmark"
          label="Landmark"
          name="landmark"
          value={landmark}
          onChange={(e) => setLandmark(e.target.value)}
          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full !p-2.5"
          InputLabelProps={{ shrink: true }}
        />

        <FormControl component="fieldset" className="!pt-2">
          <FormLabel component="legend" className="text-sm font-medium text-gray-700 link !mb-0">
            Address Type
          </FormLabel>
          <RadioGroup
            row
            aria-label="address type"
            name="addressType"
            value={addressType}
            onChange={(e) => setAddressType(e.target.value)}
          >
            <FormControlLabel value="Home" control={<Radio size="small" />} label="Home" className="text-gray-800" />
            <FormControlLabel value="Office" control={<Radio size="small" />} label="Office" className="text-gray-800" />
          </RadioGroup>
        </FormControl>

        <Button
          type="submit"
          fullWidth
          variant="contained"
          className="bg-red-500 hover:bg-red-600 text-white font-bold !mt-6 !py-2 !px-4 rounded-lg transition duration-200 ease-in-out"
          sx={{
            // Use sx for Material-UI specific styling overrides that might not be easily done with className
            // For instance, if the button has specific internal padding or line-height that needs fine-tuning
            // This is just to ensure any default Material-UI styles are overridden cleanly
            backgroundColor: '#FF5733', // Reapply exact color from image if Tailwind's red-500 is not exact
            '&:hover': {
              backgroundColor: '#E04E2D', // Darker red on hover
            },
          }}
        >
          SAVE
        </Button>
      </form>
    </Box>
  );
}

export default AddAddress;