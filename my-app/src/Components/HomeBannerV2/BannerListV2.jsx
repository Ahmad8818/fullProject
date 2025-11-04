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
import { TbEyeShare } from "react-icons/tb";

import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import { useState } from 'react';
import { useEffect } from 'react';
import { deleteData, getData } from '../../utils/api';
import { useContext } from 'react';
import { myContext } from '../../App';
import { Link } from 'lucide-react';

const BannerListV2 = () => {
  
const [getBanner , setBanner] = useState([])
const context =useContext(myContext)
const bannerData = async () => {
  const res = await getData("/api/bannerV1/").then((res)=>{
    console.log( "BannerDataWithInfo",res?.data)
    setBanner(res?.data)
  })
}
  const navigate = useNavigate();
  
  useEffect(()=>{
    bannerData();
  },[])
 
const handleDelete = async (id) => {

  try {
   
    const res = await deleteData(`/api/bannerV1/${id}`);
    bannerData();

    
  } catch (error) {
    console.error("Delete error:", error);
    alert( "Something went wrong while deleting category.");
  }
};
const handleEdit = (sliderId) => {
  console.log("Editing slider with ID:", sliderId); 
   navigate(`/editHomeBannerV2/${sliderId}`);

  };
  const handleShow = (sliderId) => {
  console.log("ShowBannerDetails slider with ID:", sliderId); 
   navigate(`/homeBanner/${sliderId}`);

  };

  // return (
  //   <section className="bg-white shadow-md !p-6 rounded-lg">
  //     {/* Header */}
  //     <div className="flex justify-between items-center !mb-6">
  //       <h3 className="text-2xl font-semibold text-gray-800">Banners List</h3>
  //       <Button
  //         variant="contained"
  //         startIcon={<AddIcon />}
  //         onClick={()=> navigate("/home-bannersV2/add")}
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
  //                 {/* <img
  //                   src={slider.images}
  //                   alt={`Slider ${slider.id}`}
  //                   className="w-48 h-20 object-cover rounded-md transition-transform duration-200 hover:scale-105"
  //                 /> */}
  //                 <div className="bannerBoxV2 w-[40%] h-[20vh]   overflow-hidden rounded-md group relative" >
  //      <img src={slider?.images[0]} alt="title" className=' h-[211px] w-full transition-all duration-150 group-hover:scale-105' />
  //       <div className= {` info !p-5 absolute top-0 text-[#000000d5] ${slider?.alignInfo[0] === "left" ? 'left-0' :'right-0 !pl-5'} w-[50%]
  //       h-[100%] flex flex-col  justify-center ` } >
  //        <h2 className='text-[15px] font-[600]  '> {slider?.bannerTitle ||"Buy Men's Footwear with low price" }</h2>
  //        <span className='text-[15px] font-[600] text-[#ff5252] w-full  '>{  slider?.price ||"₹1500"}</span>
  //     </div>
  //     </div>
  //               </TableCell>
  //               <TableCell>
  //                 <IconButton
  //                   color="primary"
  //                  onClick={() =>{ handleEdit(slider?._id)} }

  //                 >
  //                   <EditIcon />
  //                 </IconButton>
  //                 <IconButton
  //                   color="success"
  //                  onClick={() =>{ handleShow(slider?._id)} }

  //                 >
  //                   <TbEyeShare size={20} className="bold " />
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
  <section className="bg-white shadow-md p-4 md:p-6 rounded-lg w-full">
    {/* Header */}
    <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 mb-6">
      <h3 className="text-xl sm:text-2xl font-semibold text-gray-800">
        Banners List
      </h3>

      <Button
        variant="contained"
        startIcon={<AddIcon />}
        onClick={() => navigate("/home-bannersV2/add")}
        sx={{
          bgcolor: "#2563EB",
          "&:hover": { bgcolor: "#1D4ED8" },
          py: 1,
          px: 2,
          fontWeight: "bold",
          borderRadius: "8px",
          boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
          textTransform: "none",
          width: { xs: "100%", sm: "auto" }, // full width on mobile
        }}
      >
        Add Home Banner
      </Button>
    </div>

    {/* Table */}
    <div className="overflow-x-auto">
      <TableContainer component={Paper} className="shadow-md rounded-lg">
        <Table>
          <TableHead sx={{ backgroundColor: "#F9FAFB" }}>
            <TableRow>
              <TableCell>
                <strong>Image</strong>
              </TableCell>
              <TableCell align="center">
                <strong>Action</strong>
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {getBanner.map((slider, ind) => (
              <TableRow key={ind} hover>
                {/* Image */}
                <TableCell>
                  <div className="w-full sm:w-[300px] h-[140px] sm:h-[200px] overflow-hidden rounded-md group relative">
                    <img
                      src={slider?.images[0]}
                      alt="Banner"
                      className="h-full w-full object-cover transition-all duration-200 group-hover:scale-105"
                    />
                    <div
                      className={`absolute top-0 text-[#000000d5] ${
                        slider?.alignInfo[0] === "left"
                          ? "left-0"
                          : "right-0 pl-5"
                      } w-[60%] h-full flex flex-col justify-center p-3`}
                    >
                      <h2 className="text-sm sm:text-[15px] font-semibold">
                        {slider?.bannerTitle || "Buy Men's Footwear with low price"}
                      </h2>
                      <span className="text-sm sm:text-[15px] font-semibold text-[#ff5252]">
                        {slider?.price || "₹1500"}
                      </span>
                    </div>
                  </div>
                </TableCell>

                {/* Action Buttons */}
                <TableCell align="center">
                  <div className="flex flex-col justify-center items-center gap-x-0 gap-y-1">
                    <IconButton
                      color="primary"
                      onClick={() => handleEdit(slider?._id)}
                    >
                      <EditIcon fontSize="small" />
                    </IconButton>

                    <IconButton
                      color="success"
                      onClick={() => handleShow(slider?._id)}
                    >
                      <TbEyeShare size={18} />
                    </IconButton>

                    <IconButton
                      color="error"
                      onClick={() => handleDelete(slider._id)}
                    >
                      <DeleteIcon fontSize="small" />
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

export default BannerListV2;
