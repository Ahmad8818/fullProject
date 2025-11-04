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
const getAllProductRam = async () => {
  const res = await getData(`/api/product/getAllProRam/get`).then((res)=>{
    setRamsData(res?.productRams)
    console.log(res)
  })
}
  useEffect(()=>{
  getAllProductRam();
},[])
  const handleAddRam = () => {
    if (ramValue.trim() !== '') {
      setRams([...rams, ramValue]);
      setRamValue('');
    }
  };

  const handleDelete = (id) => {
    setIsLoading(true)
    deleteData(`/api/product/deleteProRam/${id}`,ramsData).then((res)=>{
     getAllProductRam();
setIsLoading(false)
    })
    const newRams = rams.filter((_, i) => i !== index);
    setRams(newRams);
  };

  const handleEdit = (id) => {
    setIsLoading(true)
getData(`/api/product/getProRam/${id}`).then((res)=>{
  setName(res?.productRams?.name)
  setEditId(res?.productRams?._id)
  
})

  };
  const handleSubmit = (e)=>{
       e.preventDefault();
    setIsLoading(true)

if(name === ""){
    context.alertBox("error","please Add Product Ram ")
    return false
}
if(editId === ""){
postData(`/api/product/createProRam`,{name:name}).then((res)=>{
context.alertBox("success",res?.message)
    setIsLoading(false)
getAllProductRam();
setName("")
})
}
if(editId !== ""){
  editData(`/api/product/updateProRam/${editId}`,{name:name}).then((res)=>{
context.alertBox("success",res?.message)
    setIsLoading(false)
getAllProductRam();
setName("")
})
}


  }

  // return (
  //   <div className="!p-4 bg-gray-100 min-h-screen">
  //     {/* "Add Product RAMS" Section */}
  //     <Paper className="!p-6 !mb-6 shadow-md rounded-lg">
  //       <Typography variant="h5" component="h2" className="font-bold !mb-4">
  //         Add Product RAMS
  //       </Typography>
  //       <form onSubmit={handleSubmit} className="flex items-center !space-x-4">
          
  //         <TextField
  //           fullWidth
  //           // label="PRODUCT RAM"
  //           variant="outlined"
  //           value={name}
  //           onChange={(e) => setName(e.target.value)}
  //           className="flex-grow"
  //         />
         
  //         <Button
  //         type='submit'
  //           variant="contained"
  //           startIcon={<CloudUploadIcon />}
  //           className="bg-blue-600 hover:bg-blue-700 text-white !py-3 !px-6"
  //           onClick={handleAddRam}
  //         >
  //           Publish and View
  //         </Button>
          
          
  //       </form>
  //     </Paper>

  //     {/* RAM List Section */}
  //     <TableContainer component={Paper} className="shadow-md rounded-lg">
  //       <Table className="min-w-full divide-y divide-gray-200">
  //         <TableHead className="bg-gray-50">
  //           <TableRow>
  //             <TableCell className="!px-6 !py-3 text-left !text-xs font-medium text-gray-500 uppercase tracking-wider">
  //               PRODUCT RAM
  //             </TableCell>
  //             <TableCell className="!px-6 !py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
  //               ACTION
  //             </TableCell>
  //           </TableRow>
  //         </TableHead>
  //         <TableBody className="bg-white !divide-y divide-gray-200">
  //           {ramsData?.map((ram, index) => (
  //             <TableRow key={index}>
  //               <TableCell className="!px-6 !py-4 whitespace-nowrap text-sm text-gray-900">
  //                 {ram?.name}
  //               </TableCell>
  //               <TableCell className="!px-6 !py-4 whitespace-nowrap text-right text-sm font-medium">
  //                 <div className="flex items-center !space-x-2">
  //                   <EditIcon
  //                     className="text-gray-500 hover:text-gray-900 cursor-pointer"
  //                     onClick={() => handleEdit(ram._id)}
  //                   />
  //                   <DeleteIcon
  //                     className="text-red-500 hover:text-red-700 cursor-pointer"
  //                     onClick={() => handleDelete(ram._id)}
  //                   />
  //                 </div>
  //               </TableCell>
  //             </TableRow>
  //           ))}
  //         </TableBody>
  //       </Table>
  //     </TableContainer>
  //   </div>
  // );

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
          Publish and View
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



