import React, { useContext, useEffect, useState } from 'react';
import {
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { deleteData, getData } from '../utils/api';
import { useNavigate, useParams } from 'react-router-dom';
import CircularProgress from '@mui/material/CircularProgress';
import { myContext } from '../App';

// import { myContext } from '../App';

const CategorySection = ({ onAddCategoryClick,  }) => {
  const {id} = useParams();
  // const context =useContext(myContext)
const [loading , setIsLoading]= useState(false)
const [catData,setCatData] = useState([])
const navigate = useNavigate()
const context = useContext(myContext)

const handleEditCategory = (categoryId) => {
   if(context.userData.role === 'Admin'){
              navigate(`/editCategories/${categoryId}`);
         }else{
             context.alertBox('error','only Admin delete this message ')
           }
  };

  const fetchCategories = async () => {
    setIsLoading(true)
    try {
      const res = await getData("/api/category/");
      setCatData(res?.data || []);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }finally{
      setIsLoading(false)
    }
  };
useEffect(() => {
  fetchCategories();
}, []); // No need to depend on `id` if fetching all categories

 

  

const handleDelete = async (id) => {

  try {
        if(context.userData.role === 'Admin'){
          const res = await deleteData(`/api/category/${id}`);
    setCatData(catData.filter((t)=>t._id !== id))
         }else{
             context.alertBox('error','only Admin delete this message ')
           }
    
  } catch (error) {
    console.error("Delete error:", error);
    alert( "Something went wrong while deleting category.");
  }
};


   

  return (
    <section className="bg-white shadow-md !p-6 rounded-lg">
      {/* Header */}
      <div className="flex justify-between items-center !mb-6">
        <h3 className="text-2xl font-semibold text-gray-800">Category List</h3>
        <Button
          variant="contained"
          onClick={()=>{navigate("/categories/add")}}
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
          ADD CATEGORY
        </Button>
      </div>

      {/* Table */}
      <TableContainer component={Paper} className="shadow-md rounded-lg">
    
           <Table>
          <TableHead sx={{ backgroundColor: '#F9FAFB' }}>
            <TableRow>
              <TableCell><strong>Category Images</strong></TableCell>
              <TableCell><strong>Category Name</strong></TableCell>
              <TableCell><strong>Action</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {
              loading === true ? (
                <div className="w-full h-50 flex items-center justify-end">
                    <CircularProgress color="inherit" size={44} />
                  </div>
              ) : (
                <>
                 {catData?.map((category ) => (
              <TableRow key={category._id} hover>
                <TableCell>
                  <img
                    src={category.images}
                    alt={category.name}
                    className="w-10 h-10 rounded-md object-cover"
                  />
                </TableCell>
                <TableCell>{category.name}</TableCell>
                <TableCell>
                  <IconButton color="primary" 
                  // onClick={() =>{ onEditCategory(category._id)} }
                  onClick={() =>{ handleEditCategory(category._id)} }

                  >
                    <EditIcon />
                  </IconButton>
                  <IconButton color="error" 
                  onClick={() => handleDelete(category._id)}>
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
                </>
              )
            }
           
          </TableBody>
        </Table>
       
    

       
      </TableContainer>
    </section>
  );
};

export default CategorySection;
