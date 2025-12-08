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

const AddProductWeight = () => {
    const context = useContext(myContext)
    const [formData,setFormData] = useState({
        name:"",
    })
    const [loading , setIsLoading] = useState(false)
    const [name,setName] = useState()
    const [editId , setEditId] = useState("")
  const [weightData, setWeightData] = useState([]);
  //todo:test
  const getAllProductWeight = async () => {
  try {
    const res = await getData(`/api/product/getAllProWeight/get`);
    setWeightData(res?.productWeight || []);
    console.log("Fetched Weights:", res);
  } catch (error) {
    console.error("Error fetching product weights:", error);
  }
};

// const getAllProductWeight = async () => {
//   const res = await getData(`/api/product/getAllProWeight/get`).then((res)=>{
//     setWeightData(res?.productWeight)
//     console.log(res)
//   })
// }
  useEffect(()=>{
  getAllProductWeight();
},[])
  const handleAddRam = () => {
    if (ramValue.trim() !== '') {
      setRams([...rams, ramValue]);
      setRamValue('');
    }
  };
//todo:test
const handleDelete = async (id) => {
  setIsLoading(true);
  try {
    await deleteData(`/api/product/deleteProWeight/${id}`);
    context.alertBox("success", "Weight deleted successfully");
    await getAllProductWeight();
  } catch (error) {
    console.error("Error deleting weight:", error);
    context.alertBox("error", "Failed to delete weight");
  } finally {
    setIsLoading(false);
  }
};

const handleEdit = async (id) => {
  setIsLoading(true);
  try {
    const res = await getData(`/api/product/getProWeight/${id}`);
    setName(res?.productWeight?.name || "");
    setEditId(res?.productWeight?._id || "");
  } catch (error) {
    console.error("Error fetching weight:", error);
    context.alertBox("error", "Failed to fetch weight");
  } finally {
    setIsLoading(false);
  }
};

const handleSubmit = async (e) => {
  e.preventDefault();
  if (!name.trim()) {
    context.alertBox("error", "Please add product weight");
    return;
  }

  setIsLoading(true);
  try {
    if (!editId) {
      const res = await postData(`/api/product/createProWeight`, { name });
      context.alertBox("success", res?.message);
    } else {
      const res = await editData(`/api/product/updateProWeight/${editId}`, { name });
      context.alertBox("success", res?.message);
    }
    setName("");
    setEditId("");
    await getAllProductWeight();
  } catch (error) {
    console.error("Error saving weight:", error);
    context.alertBox("error", "Failed to save weight");
  } finally {
    setIsLoading(false);
  }
};

//   const handleDelete = (id) => {
//     setIsLoading(true)
//     deleteData(`/api/product/deleteProWeight/${id}`,weightData).then((res)=>{
//      getAllProductWeight();
// setIsLoading(false)
//     })
//     const newRams = rams.filter((_, i) => i !== index);
//     setRams(newRams);
//   };

//   // Note: Edit functionality is left as a placeholder as it requires more complex state management.
//   const handleEdit = (id) => {
//     setIsLoading(true)
// getData(`/api/product/getProWeight/${id}`).then((res)=>{
//   setName(res?.productWeight?.name)
//   setEditId(res?.productWeight?._id)
  
// })

//   };
//   const handleSubmit = (e)=>{
//        e.preventDefault();
//     setIsLoading(true)

// if(name === ""){
//     context.alertBox("error","please Add Product Weight ")
//     return false
// }
// if(editId === ""){
// postData(`/api/product/createProWeight`,{name:name}).then((res)=>{
// context.alertBox("success",res?.message)
//     setIsLoading(false)
// getAllProductWeight();
// setName("")
// })
// }
// if(editId !== ""){
//   editData(`/api/product/updateProWeight/${editId}`,{name:name}).then((res)=>{
// context.alertBox("success",res?.message)
//     setIsLoading(false)
// getAllProductWeight();
// setName("")
// })
// }


//   }

   
return (
  <div className="p-4 bg-gray-100 min-h-screen">
    {/* Add Product Weight Section */}
    <Paper className="p-6 mb-6 shadow-md rounded-lg">
      <Typography
        variant="h5"
        component="h2"
        className="font-bold mb-4 text-center md:text-left"
      >
        Add Product Weight
      </Typography>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col md:flex-row items-stretch md:items-center gap-4"
      >
        {/* Input Field */}
        <TextField
          fullWidth
          placeholder="Enter Product Weight (e.g. 1kg, 500g)"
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
          Publish and View
        </Button>
      </form>
    </Paper>

    {/* Product Weight List Section */}
    <div className="overflow-x-auto">
      <TableContainer component={Paper} className="shadow-md rounded-lg">
        <Table className="min-w-full divide-y divide-gray-200">
          <TableHead className="bg-gray-50">
            <TableRow>
              <TableCell className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Product Weight
              </TableCell>
              <TableCell className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Action
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody className="bg-white divide-y divide-gray-200">
            {weightData?.length > 0 ? (
              weightData.map((weight, index) => (
                <TableRow key={index} className="hover:bg-gray-50">
                  <TableCell className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {weight?.name}
                  </TableCell>
                  <TableCell className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex justify-end items-center gap-3">
                      <EditIcon
                        className="text-gray-500 hover:text-blue-600 cursor-pointer transition"
                        onClick={() => handleEdit(weight._id)}
                      />
                      <DeleteIcon
                        className="text-red-500 hover:text-red-700 cursor-pointer transition"
                        onClick={() => handleDelete(weight._id)}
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
                  No product weights found.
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

export default AddProductWeight;



