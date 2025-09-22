import React, { useState } from 'react'

import { TableBody,Paper, TableCell, IconButton, TableContainer, TableHead, TableRow, Button } from '@mui/material';
import { Table } from 'lucide-react';
import EditIcon from '@mui/icons-material/Edit'; // For edit action
import DeleteIcon from '@mui/icons-material/Delete'; 
import AddIcon from '@mui/icons-material/Add';


const HomeSliderSection = ({ onAddBannerClick }) => {

  // Sample slider data
  const sliders = [
    {
      id: 1,
      image: 'https://placehold.co/200x80/E0F2F7/000000?text=Slider1',
    },
    {
      id: 2,
      image: 'https://placehold.co/200x80/E0F2F7/000000?text=Slider2',
    },
    {
      id: 3,
      image: 'https://placehold.co/200x80/E0F2F7/000000?text=Slider3',
    },
    {
      id: 4,
      image: 'https://placehold.co/200x80/E0F2F7/000000?text=Slider4',
    },
  ];
  return (
    <section className="bg-white shadow-md !p-6 rounded-lg">
      <div className="flex justify-between items-center !mb-6">
        <h3 className="text-2xl font-semibold text-gray-800">Home Slider Banners</h3>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={onAddBannerClick}
          sx={{
            bgcolor: '#2563EB', // blue-600
            '&:hover': {
              bgcolor: '#1D4ED8', // blue-700
            },
            py: 1,
            px: 2,
            fontWeight: 'bold',
            borderRadius: '8px',
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
            textTransform: 'none',
          }}
        >
          ADD HOME SLIDE
        </Button>
      </div>
<div className="overflow-x-auto rounded-lg shadow-md">
  <table className="min-w-full text-sm text-left text-gray-700">
    <thead className="bg-gray-100 text-xs uppercase">
      <tr>
        <th className="!px-4 !py-3 font-bold text-gray-600">IMAGE</th>
        <th className="!px-4 !py-3 font-bold text-gray-600">ACTION</th>
      </tr>
    </thead>
    <tbody>
      {sliders.map((slider) => (
        <tr key={slider.id} className="border-b">
          <td className="!px-4 !py-3">
            <img
              src={slider.image}
              alt={`Slider ${slider.id}`}
              className="w-48 h-20 object-cover rounded-md"
            />
          </td>
          <td className="!px-4 !py-3">
            <div className="flex space-x-2">
              <button
                onClick={() => console.log('Edit', slider.id)}
                className="text-blue-600 hover:underline"
              >
                Edit
              </button>
              <button
                onClick={() => console.log('Delete', slider.id)}
                className="text-red-600 hover:underline"
              >
                Delete
              </button>
            </div>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>

      {/* <TableContainer component={Paper} sx={{ borderRadius: '8px', boxShadow: 3 }}>
        <Table sx={{ minWidth: 650 }} aria-label="home slider table">
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold', bgcolor: 'rgb(243 244 246)', color: 'rgb(75 85 99)' }}>IMAGE</TableCell>
              <TableCell sx={{ fontWeight: 'bold', bgcolor: 'rgb(243 244 246)', color: 'rgb(75 85 99)' }}>ACTION</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {sliders.map((slider) => (
              <TableRow key={slider.id}>
                <TableCell>
                  <img src={slider.image} alt={`Slider ${slider.id}`} className="w-48 h-20 object-cover rounded-md" />
                </TableCell>
                <TableCell>
                  <div>
                    <IconButton color="primary" size="small" sx={{ mr: 0.5 }}>
                      <EditIcon fontSize="small" />
                    </IconButton>
                    <IconButton color="error" size="small">
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer> */}
    </section>
  )
}

export default HomeSliderSection



