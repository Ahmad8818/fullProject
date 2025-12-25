import React, { useContext } from 'react'
import { Button } from '@mui/material'
import AddIcon from '@mui/icons-material/Add';
import { myContext } from '../App';
import { useNavigate } from 'react-router-dom';
import { AddButton } from '../utils/CustomButton';

const Welcome = ({ onAddProductClick }) => {
  const context = useContext(myContext);
  const navigate = useNavigate();
  return (
     <section className="bg-white shadow-md !p-6 rounded-lg !mb-8 flex flex-col md:flex-row items-center justify-between">
     <div>
        <h3 className="text-3xl font-bold text-gray-800 !mb-2">Welcome, <span className="text-blue-600 font-serif">{context?.userData?.name}</span></h3>
        <p className="text-gray-600 !mb-4">Here's What happening on your store today. See the statistics at once.</p>
        
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={()=> navigate('/products/add')}
          sx={{
            bgcolor: '#2563EB', // blue-600 5555
            '&:hover': {
              bgcolor: '#1D4ED8', // blue-700
            },
            py: 1.5,
            px: 3,
            fontWeight: 'bold',
            borderRadius: '8px',
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
            textTransform: 'none',
          }}
        >
          Add Product
        </Button>
      </div>
      <div className="!mt-6 md:!mt-0">
        <img src="https://ecommerce-admin-view.netlify.app/shop-illustration.webp" alt="Store Illustration" className="w-[20vw] h-[35vh]" />
      </div>
    </section>
  )
}

export default Welcome