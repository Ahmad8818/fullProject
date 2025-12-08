import React, { useEffect, useState } from "react";
import { Button, IconButton } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import { useNavigate, useParams } from "react-router-dom";
import { deleteData, getData } from "../../utils/api";

const  LogoSection = ({ onAddBannerClick }) => {
  const {id} = useParams();
const navigate = useNavigate()
 const handleEdit = (sliderId) => {
  console.log("Editing slider with ID:", sliderId); 
    navigate(`/editLogo/${sliderId}`);
  };
const [sliderData,setSliderData] = useState([])
const fetchLogos = async () => {
    try {
      const res = await getData("/api/logo/");
      setSliderData(res?.data || []);
    } catch (error) {
      console.error("Error fetching logos:", error);
      context?.alertBox("error", "Failed to fetch logos");
    }
  };
useEffect(() => {
  fetchLogos();
}, [id]);

// useEffect(()=>{
// getData("/api/logo/").then((res)=>{
// setSliderData(res?.data)
// })
// },[id])
const handleDelete = async (id) => {

  try {
   
    const res = await deleteData(`/api/logo/${id}`);
    
  fetchLogos();
 
  } catch (error) {
    console.error("Delete error:", error);
    alert( "Something went wrong while deleting category.");
  }
};


  return (
    <section className="bg-white shadow-md p-6 rounded-lg">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-2xl font-semibold text-gray-800">
          Manage Logo
        </h3>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={()=> navigate("/addLogo")}
          sx={{
            bgcolor: "#2563EB", // blue-600
            "&:hover": { bgcolor: "#1D4ED8" }, // blue-700
            py: 1,
            px: 2,
            fontWeight: "bold",
            borderRadius: "8px",
            boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
            textTransform: "none",
          }}
        >
          ADD LOGO
        </Button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-lg shadow-md">
        <table className="min-w-full text-sm text-left text-gray-700">
          <thead className="bg-gray-100 text-xs uppercase">
            <tr>
              <th className="px-4 py-3 font-bold text-gray-600">Image</th>
              <th className="px-4 py-3 font-bold text-gray-600">Action</th>
            </tr>
          </thead>
          <tbody>
            {sliderData.map((slider , ind) =>{
              return(
 <tr key={ind} className="border-b">
                <td className="px-4 py-3">
                  <img
                    src={slider?.images}
                    alt={`Home slider banner `}
                    className="w-48 h-20 object-cover rounded-md"
                  />
                </td>
                <td className="px-4 py-3">
                  <div className="flex space-x-2">
                    <IconButton
                      color="primary"
                      size="small"
                      onClick={() =>{ handleEdit(slider?._id)} }

                    >
                      <EditIcon fontSize="small" />
                    </IconButton>
                    <IconButton
                      color="error"
                      size="small"
                  onClick={() => handleDelete(slider._id)}

                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </div>
                </td>
              </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default LogoSection;
