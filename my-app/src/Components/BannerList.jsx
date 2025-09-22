import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Button,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';

const BannerList = ({ onAddBannerClick }) => {
  // Sample slider data
  const sliders = [
    {
      id: 1,
      image: 'https://placehold.co/200x80/E0F2F7/000000?text=Slider1',
    },
    {
      id: 2,
      image: 'https://serviceapi.spicezgold.com/download/1741663408792_1737020756772_New_Project_1.png',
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
      {/* Header */}
      <div className="flex justify-between items-center !mb-6">
        <h3 className="text-2xl font-semibold text-gray-800">Banners List</h3>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={onAddBannerClick}
          sx={{
            bgcolor: '#2563EB',
            '&:hover': {
              bgcolor: '#1D4ED8',
            },
            py: 1,
            px: 2,
            fontWeight: 'bold',
            borderRadius: '8px',
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
            textTransform: 'none',
          }}
        >
          Add Home Banner
        </Button>
      </div>

      {/* Table */}
      <TableContainer component={Paper} className="shadow-md rounded-lg">
        <Table>
          <TableHead sx={{ backgroundColor: '#F9FAFB' }}>
            <TableRow>
              <TableCell><strong>Image</strong></TableCell>
              <TableCell><strong>Action</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {sliders.map((slider) => (
              <TableRow key={slider.id} hover>
                <TableCell>
                  <img
                    src={slider.image}
                    alt={`Slider ${slider.id}`}
                    className="w-48 h-20 object-cover rounded-md transition-transform duration-200 hover:scale-105"
                  />
                </TableCell>
                <TableCell>
                  <IconButton
                    color="primary"
                    onClick={() => console.log('Edit', slider.id)}
                  >
                    <EditIcon />
                  </IconButton>
                  <IconButton
                    color="error"
                    onClick={() => console.log('Delete', slider.id)}
                  >
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </section>
  );
};

export default BannerList;
