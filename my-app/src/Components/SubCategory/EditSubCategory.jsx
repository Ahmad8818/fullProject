import React, { useContext, useEffect, useState } from 'react'
import {
  Box,
  Button,
  IconButton,
  MenuItem,
  Select,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { myContext } from '../../App';
import { deleteData, editData } from '../../utils/api';
const EditSubCategory = (props) => {
const [edit ,setEdit] = useState(false)
const context = useContext(myContext)
const [loading,setLoading]= useState(false)
const [selectVal , setSelectVal] = useState('')
const [formData, setFormData] = useState({
    name: "",
    parentCatName: null,
    parentId: null,
  });
  

useEffect(() => {
  setFormData({
    name: props?.name || "",
    parentCatName: props?.selectedCatName || "",
    parentId: props?.selectedCat || "", 
  });
  setSelectVal(props?.selectedCat || "");
}, [props]);
const handleChange = (e) => {
  const value = e.target.value;
  setSelectVal(value);
  setFormData((prev) => ({ ...prev, parentId: value }));
};

const onChangeInput = (e) => {
  const { name, value } = e.target;
  setFormData((prev) => ({
    ...prev,
    [name]: value,
  }));
};

const handleSubmit = async (e) => {
  e.preventDefault();
  console.log("running handle Submit ")
  setLoading(true);

  if (formData.name.trim() === "") {
    context.alertBox("error", "Please enter Category name");
    setLoading(false);
    return;
  }

  try {
    const res = await editData(`/api/category/${props?.id}`, formData);
    setTimeout(() => {
      context.alertBox("success", res?.data?.message);
      context?.getCat();
      setLoading(false);
      setEdit(false);
    }, 1000);
  } catch (error) {
    console.error("Edit API Error:", error);
    context.alertBox("error", "Something went wrong!");
    setLoading(false);
  }
};
//todo:test
const deleteCat = async (id) => {
  try {
    const res = await deleteData(`/api/category/${id}`);
    // if (res?.success == 'true') {
      context?.alertBox("success", res?.message || "Category deleted successfully");
      context?.getCat();
    // } else {
    //   context?.alertBox("error", res?.message || "Failed to delete category");
    // }
  } catch (error) {
    console.error("Error deleting category:", error);
    context?.alertBox("error", "Something went wrong while deleting category");
  }
};

// const deleteCat = (id)=>{
//     deleteData(`/api/category/${id}`).then((res)=>{
//         context?.getCat();
//     })
// }
  return (
   <form onSubmit={handleSubmit} className='w-full flex items-center gap-3 p-0 px-4 '>
    {
        edit === true &&
        <>
        <div className="flex item-center justify-between py-2 gap-4">
          <div className="w-[150px]">
            <Select
            style= {{zoom:'75%'}}
            className="w-full"
            size="small"
            value={selectVal}
            onChange={handleChange}
            displayEmpty
            inputProps={{'aria-label':'without label'}}
            >
            {
                props?.catData?.length !== 0 && props?.catData?.map((item,index)=>{
                    return(
                      <MenuItem
                       value={item?._id}
                        key={index}
                      onClick={() => {
                         setFormData((prev) => ({
                           ...prev,
                          parentCatName: item?.name, 
                           }));
                                 }}
>
  {item?.name}
</MenuItem>
                    )
                })
            }
            </Select>
            </div> 
            <input type="text" className='w-full h-[30px] border border-[rgba(0,0,0,0.2)] focus:outline-none
            focus-border-[rgba(0,0,0,0.4)] rounded-sm p-3 text-sm '
            name="name" value={formData?.name} onChange={onChangeInput}
            />
             <Button 
             size="small" 
             className="btn-sml !text-[green] !border-[green] hover:!bg-green-700 hover:!text-white hover:!border-white " 
             type="submit"
             variant="outlined" 
             >
               {
                loading === true ?
                <p>loding</p>
                :
                <>Edit</>
               }
            </Button>
            <Button className="btn-sml !text-[red] !border-[red] hover:!bg-red-700 hover:!text-white hover:!border-white " size="small" variant="outlined" onClick={()=>{setEdit(false)}} >
               cancel
            </Button>
        </div>
        </>
    }
    
    {
        edit === false &&
        <>
    <span className='font-500 text-[14px]'>{props?.name}</span>

        <div className="flex items-center ml-auto gap-2">
        <Box display="flex" alignItems="center" gap={1}>
          <IconButton 
          type='submit'
          color="primary" 
          size="small"
          onClick={()=>{
          setEdit(true)
        //   setSelectVal(props.selectCat)

          }}
          >
            <EditIcon fontSize="small" />
          </IconButton>
             <IconButton 
             color="error"
              size="small"
              onClick={()=>{deleteCat(props?.id)}}
              >
                <DeleteIcon fontSize="small" />
             </IconButton>
         </Box>
    </div>
        </>
    }
    
   </form>
  )
}

export default EditSubCategory