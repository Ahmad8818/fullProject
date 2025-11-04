import React from 'react';

import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useNavigate } from 'react-router-dom';
import { deleteData, getData } from '../../utils/api';
import { useEffect } from 'react';
import { useState } from 'react';



const BlogListPage = () => {
const [getBlog , setBlog] = useState([])
const blogData = async () => {
  const res = await getData("/api/blog/").then((res)=>{
    console.log( "BlogData",res?.data)
    setBlog(res?.data)
  })
}
  const navigate = useNavigate();
  
  useEffect(()=>{
    blogData();
  },[])
 
const handleDelete = async (id) => {

  try {
   
    const res = await deleteData(`/api/blog/${id}`);
    blogData();

    
  } catch (error) {
    console.error("Delete error:", error);
    // alert( "Something went wrong while deleting category.");
  }
};
const handleEdit = (Id) => {
  console.log("Editing slider with ID:", Id); 
    navigate(`/editBlogs/${Id}`);
  };
const getPlainText = (html) => {
  const tempDiv = document.createElement("div");
  tempDiv.innerHTML = html;
  return tempDiv.textContent || tempDiv.innerText || "";
};
//   return (
//    <div className="!p-6">
//       {/* Header */}
//       <div className="flex items-center justify-between !mb-6">
//         <h2 className="text-2xl font-bold">Blog List</h2>
//         <button 
//         onClick={()=>{navigate("/addBlogs")}}
//         className="bg-blue-600 text-white !px-4 !py-2 rounded hover:bg-blue-700 transition">
//           ADD BLOG
//         </button>
//       </div>

//       {/* Table Header */}
//       <div className="grid grid-cols-12 bg-gray-100 font-semibold !p-3 rounded-t">
//         <div className="col-span-2">IMAGE</div>
//         <div className="col-span-3">TITLE</div>
//         <div className="col-span-5">DESCRIPTION</div>
//         <div className="col-span-2 text-right">ACTION</div>
//       </div>

//       {/* Blog Items */}
//       {getBlog.map((blog , ind) => (
//         <div
//           key={blog.id || ind}
//           className="grid grid-cols-12 items-center border-b !p-3 hover:bg-gray-50 transition group"
//         >
//           {/* Image */}
//           <div className="col-span-2">
//             <img
//               src={blog.images}
//               alt="Blog"
//               className="w-38 h-26 object-cover rounded group-hover:scale-105"
//             />
//           </div>

//           {/* Title */}
//           <div className="col-span-3">
//             <p className="font-medium">{blog.title}</p>
//           </div>

//           {/* Description */}
          
//           <div className="col-span-5 text-sm text-gray-600">
// <p className="text-gray-700 line-clamp-4">
//       {getPlainText(blog.description)}
//     </p>
//           </div>

//           {/* Actions */}
//           <div className="col-span-2 text-right !space-x-2">
//             <button
//             onClick={() => handleEdit(blog._id)}

//              className="text-blue-600 hover:underline text-lg"
//              ><EditIcon/>
//              </button>
//             <button 
//             onClick={() => handleDelete(blog._id)}
//             className="text-red-600 hover:underline text-lg"><DeleteIcon/></button>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
return (
  <div className="p-4 sm:p-6 w-full overflow-x-auto">
    {/* Header */}
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-3">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Blog List</h2>
      <button
        onClick={() => navigate("/addBlogs")}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition w-full sm:w-auto"
      >
        ADD BLOG
      </button>
    </div>

    {/* Table Header (hidden on mobile, visible on md+) */}
    <div className="hidden md:grid grid-cols-12 bg-gray-100 font-semibold p-3 rounded-t text-sm text-gray-700">
      <div className="col-span-2">IMAGE</div>
      <div className="col-span-3">TITLE</div>
      <div className="col-span-5">DESCRIPTION</div>
      <div className="col-span-2 text-right">ACTION</div>
    </div>

    {/* Blog Items */}
    <div className="flex flex-col gap-4">
      {getBlog.map((blog, ind) => (
        <div
          key={blog.id || ind}
          className="grid grid-cols-1 md:grid-cols-12  items-start border border-[#00000070] shadow-md rounded-md !p-3 hover:bg-gray-50 transition group"
        >
          {/* Image */}
          <div className="md:col-span-2 flex justify-center md:justify-start">
            <img
              src={blog.images}
              alt="Blog"
              className="w-full max-w-[300px] h-[100px] md:w-38 md:h-26 object-cover rounded group-hover:scale-105 transition-transform"
            />
          </div>

          {/* Title */}
          <div className="md:col-span-3 mt-2 md:mt-0">
            <p className="font-medium text-gray-800 text-center md:text-left">
              {blog.title}
            </p>
          </div>

          {/* Description */}
          <div className="md:col-span-5 text-gray-600 text-sm mt-2 md:mt-0 text-center md:text-left">
            <p className="line-clamp-3 md:line-clamp-4">{getPlainText(blog.description)}</p>
          </div>

          {/* Actions */}
          <div className="md:col-span-2 flex justify-center md:justify-end items-center gap-4 mt-3 md:mt-0">
            <button
              onClick={() => handleEdit(blog._id)}
              className="text-blue-600 hover:underline text-lg"
            >
              <EditIcon />
            </button>
            <button
              onClick={() => handleDelete(blog._id)}
              className="text-red-600 hover:underline text-lg"
            >
              <DeleteIcon />
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
);


};

export default BlogListPage;