// import React, { useContext, useEffect, useState } from "react";
// import {
//   Collapse,
//   Box,
//   List,
//   Button,
//   IconButton,
//   ListItemButton,
//   ListItemText,
//   Paper,
// } from "@mui/material";
// import AddIcon from "@mui/icons-material/Add";
// import EditIcon from "@mui/icons-material/Edit";
// import DeleteIcon from "@mui/icons-material/Delete";
// import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
// import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
// import { getData } from "../utils/api";
// import { myContext } from "../App";
// import EditSubCategory from "../Components/SubCategory/EditSubCategory";

// const SubCategoryShow = ({ onAddSubCategoryClick }) => {
//   const context = useContext(myContext);
// const [openSubCategory, setOpenSubCategory] = useState(null);
//   const [openCategory, setOpenCategory] = useState(null);
//   const [formData, setFormData] = useState({
//     name: "",
//     parentCatName: null,
//     parentId: null,
//   });

//   useEffect(() => {
//     getData("/api/category/").then((res) => {
//       context?.setCatData(res?.data);
//     });
//   }, []);

//   const handleToggleCategory = (index) => {
//     setOpenCategory(openCategory === index ? null : index);
//     setOpenSubCategory(null); 
//   };
//  const toggleSubCategory = (index) => {
//     setOpenSubCategory(openSubCategory === index ? null : index);
//   };

//   const selectCatFun = (catName) => {
//     setFormData((prev) => ({
//       ...prev,
//       parentCatName: catName,
//     }));
//   };

//   const catData = Array.isArray(context?.catData) ? context.catData : [];

//   return (
//     <section className="bg-white shadow-md p-6 rounded-lg">
//       {/* Header */}
//       <div className="flex justify-between items-center border-b pb-4 mb-6">
//         <h3 className="text-2xl font-semibold text-gray-800">
//           Sub Category List
//         </h3>
//         <Button
//           variant="contained"
//           startIcon={<AddIcon />}
//           onClick={onAddSubCategoryClick}
//           sx={{
//             bgcolor: "#2563EB",
//             "&:hover": {
//               bgcolor: "#1D4ED8",
//             },
//             py: 1,
//             px: 2,
//             fontWeight: "bold",
//             borderRadius: "8px",
//             boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
//             textTransform: "none",
//           }}
//         >
//           ADD NEW SUB CATEGORY
//         </Button>
//       </div>

//       {/* Categories List */}
//       <Paper sx={{ borderRadius: "8px", boxShadow: 3 }}>
//         <List component="nav" aria-label="sub category list">
//           {catData.length > 0 ? (
//             catData.map((item, index) => (
//               <React.Fragment key={index}>
//                 {/* Category Header */}
//                 <ListItemButton onClick={() => handleToggleCategory(index)}>
//                   <ListItemText
//                     primary={item.name ?? "Unnamed Category"}
//                     primaryTypographyProps={{ fontWeight: "bold" }}
//                   />
//                   {openCategory === index ? (
//                     <KeyboardArrowUpIcon />
//                   ) : (
//                     <KeyboardArrowDownIcon />
//                   )}
//                 </ListItemButton>

//                 {/* Subcategories Collapse */}
//                 <Collapse
//                   in={openCategory === index}
//                   timeout="auto"
//                   unmountOnExit
//                 >
//                   <List component="div" disablePadding>
//                     {Array.isArray(item?.children) && item.children.length > 0 ? (
//                       item.children.map((subCat, subIndex) => (
                        
//                         <ListItemButton
//                           key={`${index}-${subIndex}`}
//                           sx={{ pl: 4 }}
//                           onClick={() => selectCatFun(item.name)}
//                         >
//                           {/* edit button */}
//                           <EditSubCategory 
//                           id={subCat._id}
//                           catData={context?.catData}
//                           name={subCat?.name}
//                           index={index}
//                           selectedCat ={subCat?.parentId}
//                           selectedCatName={subCat?.parentCatName}
//                           />

//                           {/* <ListItemText primary={subCat.name} /> */}
//                           {/* <Box display="flex" alignItems="center" gap={1}>
//                             <IconButton color="primary" size="small">
//                               <EditIcon fontSize="small" />
//                             </IconButton>
//                             <IconButton color="error" size="small">
//                               <DeleteIcon fontSize="small" />
//                             </IconButton>
//                           </Box> */}
//                         </ListItemButton>
//                       ))
//                     ) : (
//                       <ListItemButton sx={{ pl: 4 }}>
//                         <ListItemText primary="No subcategories" />
//                       </ListItemButton>
//                     )}
//                   </List>
//                 </Collapse>
                
//               </React.Fragment>
//             ))
//           ) : (
//             <ListItemButton>
//               <ListItemText primary="No categories available" />
//             </ListItemButton>
//           )}
//         </List>
//       </Paper>
//     </section>
//   );
// };

// export default SubCategoryShow;
import React, { useContext, useEffect, useState } from "react";
import {
  Collapse,
  Box,
  List,
  Button,
  IconButton,
  ListItemButton,
  ListItemText,
  Paper,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import { getData } from "../utils/api";
import { myContext } from "../App";
import EditSubCategory from "../Components/SubCategory/EditSubCategory";

const SubCategoryShow = ({ onAddSubCategoryClick }) => {
  const context = useContext(myContext);

  const [openCategory, setOpenCategory] = useState(null);
  const [openSubCategory, setOpenSubCategory] = useState(null); // NEW state for 2nd level collapse

  useEffect(() => {
    getData("/api/category/").then((res) => {
      context?.setCatData(res?.data);
    });
  }, []);

  const catData = Array.isArray(context?.catData) ? context.catData : [];

  const toggleCategory = (index) => {
    setOpenCategory(openCategory === index ? null : index);
    setOpenSubCategory(null); // close all subcategories when switching main category
  };

  const toggleSubCategory = (index) => {
    setOpenSubCategory(openSubCategory === index ? null : index);
  };

  return (
    <section className="bg-white shadow-md p-6 rounded-lg">
      {/* Header */}
      <div className="flex justify-between items-center border-b pb-4 mb-6">
        <h3 className="text-2xl font-semibold text-gray-800">
          Sub Category List
        </h3>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={onAddSubCategoryClick}
          sx={{
            bgcolor: "#2563EB",
            "&:hover": {
              bgcolor: "#1D4ED8",
            },
            py: 1,
            px: 2,
            fontWeight: "bold",
            borderRadius: "8px",
            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
            textTransform: "none",
          }}
        >
          ADD NEW SUB CATEGORY
        </Button>
      </div>

      {/* Categories List */}
      <Paper sx={{ borderRadius: "8px", boxShadow: 3 }}>
        <List component="nav" aria-label="sub category list">
          {catData.length > 0 ? (
            catData.map((item, catIndex) => (
              <React.Fragment key={catIndex}>
                {/* Main Category */}
                <ListItemButton onClick={() => toggleCategory(catIndex)}>
                  <ListItemText
                    primary={item.name ?? "Unnamed Category"}
                    primaryTypographyProps={{ fontWeight: "bold" }}
                  />
                  {openCategory === catIndex ? (
                    <KeyboardArrowUpIcon />
                  ) : (
                    <KeyboardArrowDownIcon />
                  )}
                </ListItemButton>

                {/* 1st Level Collapse - Subcategories */}
                <Collapse
                  in={openCategory === catIndex}
                  timeout="auto"
                  unmountOnExit
                >
                  <List component="div" disablePadding>
                    {Array.isArray(item?.children) && item.children.length > 0 ? (
                      item.children.map((subCat, subIndex) => (
                        <React.Fragment key={`${catIndex}-${subIndex}`}>
                          {/* Subcategory Row */}
                          <ListItemButton
                            sx={{ pl: 4 }}
                            onClick={() => toggleSubCategory(subIndex)}
                          >
                           {/* edit button */}
                           <EditSubCategory 
                           id={subCat._id}
                           catData={context?.catData}
                           name={subCat?.name}
                           index={subIndex}
                           selectedCat ={subCat?.parentId}
                           selectedCatName={subCat?.parentCatName}
                           />
                            {/* <ListItemText primary={subCat.name} /> */}
                            {Array.isArray(subCat.children) &&
                              subCat.children.length > 0 &&
                              (openSubCategory === subIndex ? (
                                <KeyboardArrowUpIcon />
                              ) : (
                                <KeyboardArrowDownIcon />
                              ))}
                          </ListItemButton>

                          {/* 2nd Level Collapse - Third-level categories */}
                          {Array.isArray(subCat.children) &&
                            subCat.children.length > 0 && (
                              <Collapse
                                in={openSubCategory === subIndex}
                                timeout="auto"
                                unmountOnExit
                              >
                                <List component="div" disablePadding>
                                  {subCat.children.map((thirdCat, thirdIndex) => (
                                    <ListItemButton
                                      key={`${catIndex}-${subIndex}-${thirdIndex}`}
                                      sx={{ pl: 8 }}
                                    >
                                     {/* edit button */}
                           <EditSubCategory 
                           id={thirdCat._id}
                           catData={item?.children}
                           name={thirdCat?.name}
                           index={thirdIndex}
                           selectedCat ={thirdCat?.parentId}
                           selectedCatName={thirdCat?.parentCatName}
                           />
                                    </ListItemButton>
                                  ))}
                                </List>
                              </Collapse>
                            )}
                        </React.Fragment>
                      ))
                    ) : (
                      <ListItemButton sx={{ pl: 4 }}>
                        <ListItemText primary="No subcategories" />
                      </ListItemButton>
                    )}
                  </List>
                </Collapse>
              </React.Fragment>
            ))
          ) : (
            <ListItemButton>
              <ListItemText primary="No categories available" />
            </ListItemButton>
          )}
        </List>
      </Paper>
    </section>
  );
};

export default SubCategoryShow;
