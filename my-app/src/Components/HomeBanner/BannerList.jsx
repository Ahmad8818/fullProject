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
import { useNavigate, useParams } from "react-router-dom";

import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import { useState } from 'react';
import { useEffect } from 'react';
import { deleteData, getData } from '../../utils/api';

const BannerList = () => {
const [getBanner , setBanner] = useState([])
const bannerData = async () => {
  const res = await getData("/api/banner/").then((res)=>{
    console.log( "BannerData",res?.data)
    setBanner(res?.data)
  })
}
  const navigate = useNavigate();
  
  useEffect(()=>{
    bannerData();
  },[])
 
const handleDelete = async (id) => {

  try {
   
    const res = await deleteData(`/api/banner/${id}`);
    bannerData();

    
  } catch (error) {
    console.error("Delete error:", error);
    alert( "Something went wrong while deleting category.");
  }
};
const handleEdit = (sliderId) => {
  console.log("Editing slider with ID:", sliderId); 
    navigate(`/editHomeBanner/${sliderId}`);
  };

  // return (
  //   <section className="bg-white shadow-md !p-6 rounded-lg">
  //     {/* Header */}
  //     <div className="flex justify-between items-center !mb-6">
  //       <h3 className="text-2xl font-semibold text-gray-800">Banners List</h3>
  //       <Button
  //         variant="contained"
  //         startIcon={<AddIcon />}
  //         onClick={()=> navigate("/home-banners/add")}
  //         sx={{
  //           bgcolor: '#2563EB',
  //           '&:hover': {
  //             bgcolor: '#1D4ED8',
  //           },
  //           py: 1,
  //           px: 2,
  //           fontWeight: 'bold',
  //           borderRadius: '8px',
  //           boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
  //           textTransform: 'none',
  //         }}
        
  //       >
  //         Add Home Banner
  //       </Button>
  //     </div>

  //     {/* Table */}
  //     <TableContainer component={Paper} className="shadow-md rounded-lg">
  //       <Table>
  //         <TableHead sx={{ backgroundColor: '#F9FAFB' }}>
  //           <TableRow>
  //             <TableCell><strong>Image</strong></TableCell>
  //             <TableCell><strong>Action</strong></TableCell>
  //           </TableRow>
  //         </TableHead>
  //         <TableBody>
  //           {getBanner.map((slider , ind) => (
  //             <TableRow key={ind} hover>
  //               <TableCell>
  //                 <img
  //                   src={slider.images}
  //                   alt={`Slider ${slider.id}`}
  //                   className="w-48 h-20 object-cover rounded-md transition-transform duration-200 hover:scale-105"
  //                 />
  //               </TableCell>
  //               <TableCell>
  //                 <IconButton
  //                   color="primary"
  //                  onClick={() =>{ handleEdit(slider?._id)} }

  //                 >
  //                   <EditIcon />
  //                 </IconButton>
  //                 <IconButton
  //                   color="error"
  //                  onClick={() => handleDelete(slider._id)}

  //                 >
  //                   <DeleteIcon />
  //                 </IconButton>
  //               </TableCell>
  //             </TableRow>
  //           ))}
  //         </TableBody>
  //       </Table>
  //     </TableContainer>
  //   </section>
  // );
return (
  <section className="bg-white shadow-md p-4 sm:p-6 rounded-lg w-full">
    {/* Header */}
    <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 mb-6">
      <h3 className="text-xl sm:text-2xl font-semibold text-gray-800 text-center sm:text-left">
        Banners List
      </h3>
      <Button
        variant="contained"
        startIcon={<AddIcon />}
        onClick={() => navigate("/home-banners/add")}
        sx={{
          bgcolor: "#2563EB",
          "&:hover": { bgcolor: "#1D4ED8" },
          py: 1,
          px: 2,
          fontWeight: "bold",
          borderRadius: "8px",
          boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
          textTransform: "none",
          width: { xs: "100%", sm: "auto" },
        }}
      >
        Add Home Banner
      </Button>
    </div>

    {/* Table Container */}
    <div className="overflow-x-auto">
      <TableContainer component={Paper} className="shadow-md rounded-lg">
        <Table>
          <TableHead sx={{ backgroundColor: "#F9FAFB" }}>
            <TableRow>
              <TableCell className="font-semibold text-gray-700 text-sm sm:text-base">
                Image
              </TableCell>
              <TableCell className="font-semibold text-gray-700 text-sm sm:text-base">
                Action
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody >
            {getBanner.map((slider, ind) => (
              <TableRow
                key={ind}
                hover
                sx={{
                  display: { xs: "flex", sm: "table-row" },
                  // flexDirection: "row",
                  alignItems: "center",
                  borderBottom: { xs: "1px solid #e5e7eb", sm: "none" },
                  mb: { xs: 1, sm: 0 },
                }}
              >
                <TableCell
                  sx={{
                    borderBottom: "none",
                    textAlign: { xs: "center", sm: "left" },
                    width:"60vw",
                    object:'cover'
                    
                  }}
                >
                  <img
                    src={slider.images}
                    alt={`Slider ${slider.id}`}
                    className="w-full sm:!w-48 h-28 sm:h-20 object-cover rounded-md transition-transform duration-200 hover:scale-105"
                  />
                </TableCell>

                <TableCell
                  sx={{
                    borderBottom: "none",
                    textAlign: { xs: "center", sm: "end" },
                    width:"20vw",

                  }}
                >
                  <div className="flex flex-col justify-end sm:!justify-end gap-1 mt-2 sm:mt-0">
                    <IconButton
                      color="primary"
                      onClick={() => handleEdit(slider?._id)}
                      size="small"
                    >
                      <EditIcon />
                    </IconButton>
                    <IconButton
                      color="error"
                      onClick={() => handleDelete(slider._id)}
                      size="small"
                    >
                      <DeleteIcon />
                    </IconButton>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  </section>
);


};

export default BannerList;
