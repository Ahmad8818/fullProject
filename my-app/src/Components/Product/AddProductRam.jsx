import React, { useContext, useState } from 'react';
import {
  TextField,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Box,
  Typography,
} from '@mui/material';
import { CloudUpload as CloudUploadIcon, Edit as EditIcon, Delete as DeleteIcon } from '@mui/icons-material';
import { myContext } from '../../App';
import { deleteData, editData, getData, postData } from '../../utils/api';
import { useEffect } from 'react';

const AddProductRam = () => {
    const context = useContext(myContext)
    const [formData,setFormData] = useState({
        name:"",
    })
    const [loading , setIsLoading] = useState(false)
    const [name,setName] = useState()
    const [editId , setEditId] = useState("")
  const [ramsData, setRamsData] = useState([]);
  //todo:test
  const getAllProductRam = async () => {
  try {
    const res = await getData(`/api/product/getAllProRam/get`);
    setRamsData(res?.productRams || []);
    console.log("Fetched RAMs:", res);
  } catch (error) {
    console.error("Error fetching RAMs:", error);
  }
};

// const getAllProductRam = async () => {
//   const res = await getData(`/api/product/getAllProRam/get`).then((res)=>{
//     setRamsData(res?.productRams)
//     console.log(res)
//   })
// }
  useEffect(()=>{
  getAllProductRam();
},[])
  const handleAddRam = () => {
    if (ramValue.trim() !== '') {
      setRams([...rams, ramValue]);
      setRamValue('');
    }
  };
//todo:test
const handleDelete = async (id, index) => {
  try {
    setIsLoading(true);
    await deleteData(`/api/product/deleteProRam/${id}`, ramsData);
    context.alertBox("success", "RAM deleted successfully");
    getAllProductRam();

    // Remove from local state
    const newRams = rams.filter((_, i) => i !== index);
    setRams(newRams);
  } catch (error) {
    console.error("Error deleting RAM:", error);
    context.alertBox("error", "Failed to delete RAM");
  } finally {
    setIsLoading(false);
  }
};

const handleEdit = async (id) => {
  try {
    setIsLoading(true);
    const res = await getData(`/api/product/getProRam/${id}`);
    setName(res?.productRams?.name || "");
    setEditId(res?.productRams?._id || "");
  } catch (error) {
    console.error("Error fetching RAM data:", error);
    context.alertBox("error", "Failed to fetch RAM data");
  } finally {
    setIsLoading(false);
  }
};

const handleSubmit = async (e) => {
  e.preventDefault();

  if (!name.trim()) {
    context.alertBox("error", "Please add Product RAM");
    return;
  }

  try {
    setIsLoading(true);

    if (!editId) {
      // Create new RAM
      const res = await postData(`/api/product/createProRam`, { name });
      context.alertBox("success", res?.message || "RAM created successfully");
    } else {
      // Update existing RAM
      const res = await editData(`/api/product/updateProRam/${editId}`, { name });
      context.alertBox("success", res?.message || "RAM updated successfully");
    }

    getAllProductRam();
    setName("");
    setEditId("");
  } catch (error) {
    console.error("Error submitting RAM:", error);
    context.alertBox("error", "Failed to submit RAM");
  } finally {
    setIsLoading(false);
  }
};

//   const handleDelete = (id) => {
//     setIsLoading(true)
//     deleteData(`/api/product/deleteProRam/${id}`,ramsData).then((res)=>{
//      getAllProductRam();
// setIsLoading(false)
//     })
//     const newRams = rams.filter((_, i) => i !== index);
//     setRams(newRams);
//   };

//   const handleEdit = (id) => {
//     setIsLoading(true)
// getData(`/api/product/getProRam/${id}`).then((res)=>{
//   setName(res?.productRams?.name)
//   setEditId(res?.productRams?._id)
  
// })

//   };
//   const handleSubmit = (e)=>{
//        e.preventDefault();
//     setIsLoading(true)

// if(name === ""){
//     context.alertBox("error","please Add Product Ram ")
//     return false
// }
// if(editId === ""){
// postData(`/api/product/createProRam`,{name:name}).then((res)=>{
// context.alertBox("success",res?.message)
//     setIsLoading(false)
// getAllProductRam();
// setName("")
// })
// }
// if(editId !== ""){
//   editData(`/api/product/updateProRam/${editId}`,{name:name}).then((res)=>{
// context.alertBox("success",res?.message)
//     setIsLoading(false)
// getAllProductRam();
// setName("")
// })
// }


//   }

   

return (
  <div className="p-4 bg-gray-100 min-h-screen">
    {/* Add Product RAM Section */}
    <Paper className="p-6 mb-6 shadow-md rounded-lg">
      <Typography
        variant="h5"
        component="h2"
        className="font-bold mb-4 text-center md:text-left"
      >
        Add Product RAM
      </Typography>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col md:flex-row items-stretch md:items-center gap-4"
      >
        {/* Input Field */}
        <TextField
          fullWidth
          placeholder="Enter Product RAM (e.g. 8GB, 16GB)"
          variant="outlined"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="flex-grow"
        />

        {/* Submit Button */}
         
        <Button
          type="submit"
          variant="contained"
          startIcon={<CloudUploadIcon />}
          className="bg-blue-600 hover:bg-blue-700 text-white py-3 px-6"
          onClick={handleAddRam}
        >
         {editId ? 'Edit and View' : ' Publish and View' }
        </Button>
      </form>
    </Paper>

    {/* RAM List Section */}
    <div className="overflow-x-auto">
      <TableContainer component={Paper} className="shadow-md rounded-lg">
        <Table className="min-w-full divide-y divide-gray-200">
          <TableHead className="bg-gray-50">
            <TableRow>
              <TableCell className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Product RAM
              </TableCell>
              <TableCell className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Action
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody className="bg-white divide-y divide-gray-200">
            {ramsData?.length > 0 ? (
              ramsData.map((ram, index) => (
                <TableRow key={index} className="hover:bg-gray-50">
                  <TableCell className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {ram?.name}
                  </TableCell>
                  <TableCell className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex justify-end items-center gap-3">
                      <EditIcon
                        className="text-gray-500 hover:text-blue-600 cursor-pointer transition"
                        onClick={() => handleEdit(ram._id)}
                      />
                      <DeleteIcon
                        className="text-red-500 hover:text-red-700 cursor-pointer transition"
                        onClick={() => handleDelete(ram._id)}
                      />
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={2}
                  className="text-center text-gray-500 py-6 text-sm"
                >
                  No RAM entries found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  </div>
);


};

export default AddProductRam;



