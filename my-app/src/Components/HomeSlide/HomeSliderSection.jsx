import React, { useEffect, useState } from "react";
import { Button, IconButton } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import { useNavigate, useParams } from "react-router-dom";
import { deleteData, getData } from "../../utils/api";
import CircularProgress from '@mui/material/CircularProgress';
import { useContext } from "react";
import { myContext } from "../../App";

const HomeSliderSection = ({ onAddBannerClick }) => {
  const {id} = useParams();
  const navigate = useNavigate()
  const [loading , setIsLoading]= useState(false)
  const context = useContext(myContext)



  const handleEdit = (sliderId) => {
     if(context.userData.role === 'Admin'){
           cconsole.log("Editing slider with ID:", sliderId); 
    navigate(`/editHomeSlide/${sliderId}`);
     }else{
         context.alertBox('error','only Admin delete this message ')
       }
  
  };
const [sliderData,setSliderData] = useState([])
//todo:test
  const fetchSlides = async () => {
    try {
      setIsLoading(true)
      const res = await getData("/api/slide/");
      setIsLoading(false)
      setSliderData(res?.data || []);
    } catch (error) {
      console.error("Error fetching slides:", error);
      context?.alertBox("error", "Failed to fetch slides");
    } finally {
      setIsLoading(false)
    }
  };
useEffect(() => {
  fetchSlides();
}, [id]);

 
const handleDelete = async (id) => {

  try {
   if(context.userData.role === 'Admin'){
           const res = await deleteData(`/api/slide/${id}`);
     setSliderData(sliderData.filter((t)=>t._id !== id))
     }else{
         context.alertBox('error','only Admin delete this message ')
       }
    
    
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
          Home Slider 
        </h3>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={()=> navigate("/addHomeSlides")}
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
          ADD HOME SLIDE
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
            {loading === true ? (
  <div className="w-full h-50 flex items-center justify-end">
    <CircularProgress className="text-black" size={44} />
  </div>
) : (
  <>
    {sliderData.map((slider, ind) => (
      <tr key={ind} className="border-b">
        <td className="px-4 py-3">
          <img
            src={slider?.images}
            alt="Home slider banner"
            className="w-48 h-20 object-cover rounded-md"
          />
        </td>

        <td className="px-4 py-3">
          <div className="flex space-x-2">
            <IconButton
              color="primary"
              size="small"
              onClick={() => handleEdit(slider?._id)}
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
    ))}
  </>
)}

            {/* {loading === true ? 
                (
                  <div className="w-full h-full flex items-center justify-center">
                    <CircularProgress className="text-black " size={44}/>
                  </div>
                ) : (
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
                )} */}
           
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default HomeSliderSection;
