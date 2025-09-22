
import React, { useState } from 'react'

import {Collapse, Box, List, Button, IconButton, ListItemButton, ListItemText, Paper } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
// import { Collapse } from 'react-collapse';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';

const SubCategoryPage = ({ onAddSubCategoryClick }) => {
    const [openCategory, setOpenCategory] = useState(null);

  // Mock data for categories and subcategories
  const categoriesWithSub = [
    {
      id: 1,
      name: 'Fashion',
      subcategories: [
        { id: 101, name: 'Men\'s Clothing' },
        { id: 102, name: 'Women\'s Clothing' },
      ],
    },
    {
      id: 2,
      name: 'Electronics',
      subcategories: [
        { id: 201, name: 'Smart Watch' },
        { id: 202, name: 'Laptops' },
        { id: 203, name: 'Smartphones' },
      ],
    },
    { id: 3, name: 'Bags', subcategories: [] },
    { id: 4, name: 'Footwear', subcategories: [] },
    { id: 5, name: 'Groceries', subcategories: [] },
    { id: 6, name: 'Beauty', subcategories: [] },
    { id: 7, name: 'Wellness', subcategories: [] },
    { id: 8, name: 'Jewellery', subcategories: [] },
  ];

  const handleToggleCategory = (categoryId) => {
    setOpenCategory(openCategory === categoryId ? null : categoryId);
  };

  return (
   <section className="bg-white shadow-md !p-6 rounded-lg">
      <div className="flex justify-between items-center !mb-6">
        <h3 className="text-2xl font-semibold text-gray-800">Sub Category List</h3>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
           onClick={onAddSubCategoryClick}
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
          ADD NEW SUB CATEGORY
        </Button>
      </div>
      <Paper sx={{ borderRadius: '8px', boxShadow: 3 }}>
        <List component="nav" aria-label="sub category list">
          {categoriesWithSub.map((category) => (
            <React.Fragment key={category.id}>
              <ListItemButton onClick={() => handleToggleCategory(category.id)}>
                <ListItemText primary={category.name} primaryTypographyProps={{ fontWeight: 'bold' }} />
                {openCategory === category.id ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
              </ListItemButton>
              <Collapse in={openCategory === category.id} timeout="auto" unmountOnExit>
                <List component="div" disablePadding>
                  {category.subcategories.length > 0 ? (
                    category.subcategories.map((sub) => (
                      <ListItemButton key={sub.id} sx={{ pl: 4 }}>
                        <ListItemText primary={sub.name} />
                        <Box>
                          <IconButton color="primary" size="small" sx={{ mr: 0.5 }}>
                            <EditIcon fontSize="small" />
                          </IconButton>
                          <IconButton color="error" size="small">
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        </Box>
                      </ListItemButton>
                    ))
                  ) : (
                    <ListItemText primary="No subcategories" sx={{ pl: 4, py: 1 }} />
                  )}
                </List>
              </Collapse>
            </React.Fragment>
          ))}
        </List>
      </Paper>
    </section>
  )
}

export default SubCategoryPage
