import React from 'react'
import { Button} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';


const CategorySection = ({ onAddCategoryClick }) => {
     const categories = [
    { id: 1, name: 'Fashion', image: 'https://placehold.co/40x40/E0F2F7/000000?text=F' },
    { id: 2, name: 'Electronics', image: 'https://placehold.co/40x40/E0F2F7/000000?text=E' },
    { id: 3, name: 'Bags', image: 'https://placehold.co/40x40/E0F2F7/000000?text=B' },
    { id: 4, name: 'Footwear', image: 'https://placehold.co/40x40/E0F2F7/000000?text=F' },
    { id: 5, name: 'Groceries', image: 'https://placehold.co/40x40/E0F2F7/000000?text=G' },
    { id: 6, name: 'Beauty', image: 'https://placehold.co/40x40/E0F2F7/000000?text=B' },
  ];

//   const handleAddCategoryClick = () => {
//     // Placeholder for opening an "Add Category" modal
//     console.log('Add Category button clicked');
//     // You could add a new state here to open a separate modal for adding categories.
//   };
  return (
     <section className="bg-white shadow-md !p-6 rounded-lg">
      <div className="flex justify-between items-center !mb-6">
        <h3 className="text-2xl font-semibold text-gray-800">Category List</h3>
        <Button
          variant="contained"
           onClick={onAddCategoryClick}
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

      <table className="min-w-full table-auto border border-gray-200 rounded-md shadow-md">
  <thead>
    <tr className="bg-gray-100 text-gray-700 font-semibold text-left">
      <th className="!p-3 border-b">IMAGE</th>
      <th className="!p-3 border-b">CATEGORY NAME</th>
      <th className="!p-3 border-b">ACTION</th>
    </tr>
  </thead>
  <tbody>
    {categories.map((category) => (
      <tr key={category.id} className="hover:bg-gray-50">
        <td className="!p-3 border-b">
          <div className="w-10 h-10">
            <img
              src={category.image}
              alt={category.name}
              className="w-full h-full rounded-md object-cover"
            />
          </div>
        </td>
        <td className="!p-3 border-b text-gray-800">{category.name}</td>
        <td className="!p-3 border-b">
          <div className="flex gap-2">
            <button
              className="text-blue-600 hover:text-blue-800"
              onClick={() => handleEdit(category.id)}
            >
              <EditIcon/>
            </button>
            <button
              className="text-red-600 hover:text-red-800"
              onClick={() => handleDelete(category.id)}
            >
               < DeleteIcon/>
            </button>
          </div>
        </td>
      </tr>
    ))}
  </tbody>
</table>

    </section>
  )
}

export default CategorySection



