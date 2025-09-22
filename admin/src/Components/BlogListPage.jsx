import React from 'react';

import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

const blogs = [
  {
    id: 1,
    image: 'https://via.placeholder.com/150',
    title: 'Sustainable living through cutting-edge prefabricated homes',
    description:
      'Give lady of they such they sure it. Me contained explained my education. Vulgar as hearts by garret. Perceived determine departure explained no...',
  },
  {
    id: 2,
    image: 'https://via.placeholder.com/150',
    title: 'Explore sustainable living through cutting-edge prefabricated homes',
    description:
      'Give lady of they such they sure it. Me contained explained my education. Vulgar as hearts by garret. Perceived determine departure explained no...',
  },
  {
    id: 3,
    image: 'https://serviceapi.spicezgold.com/download/1741758867669_7-6.jpg',
    title: 'This prefabric house is highly sustainable',
    description:
      'Give lady of they such they sure it. Me contained explained my education. Vulgar as hearts by garret. Perceived determine departure explained no...',
  },
  {
    id: 4,
    image: 'https://via.placeholder.com/150',
    title: 'Sustainable living through cutting-edge prefabricated homes',
    description:
      'Give lady of they such they sure it. Me contained explained my education. Vulgar as hearts by garret. Perceived determine departure explained no...',
  },
  {
    id: 5,
    image: 'https://via.placeholder.com/150',
    title: 'Explore sustainable living through cutting-edge prefabricated homes',
    description:
      'Give lady of they such they sure it. Me contained explained my education. Vulgar as hearts by garret. Perceived determine departure explained no...',
  },
  {
    id: 6,
    image: 'https://via.placeholder.com/150',
    title: 'This prefabric house is highly sustainable',
    description:
      'Give lady of they such they sure it. Me contained explained my education. Vulgar as hearts by garret. Perceived determine departure explained no...',
  },
];

const BlogListPage = () => {
  return (
   <div className="!p-6">
      {/* Header */}
      <div className="flex items-center justify-between !mb-6">
        <h2 className="text-2xl font-bold">Blog List</h2>
        <button className="bg-blue-600 text-white !px-4 !py-2 rounded hover:bg-blue-700 transition">
          ADD BLOG
        </button>
      </div>

      {/* Table Header */}
      <div className="grid grid-cols-12 bg-gray-100 font-semibold !p-3 rounded-t">
        <div className="col-span-2">IMAGE</div>
        <div className="col-span-3">TITLE</div>
        <div className="col-span-5">DESCRIPTION</div>
        <div className="col-span-2 text-right">ACTION</div>
      </div>

      {/* Blog Items */}
      {blogs.map((blog) => (
        <div
          key={blog.id}
          className="grid grid-cols-12 items-center border-b !p-3 hover:bg-gray-50 transition group"
        >
          {/* Image */}
          <div className="col-span-2">
            <img
              src={blog.image}
              alt="Blog"
              className="w-24 h-16 object-cover rounded group-hover:scale-105"
            />
          </div>

          {/* Title */}
          <div className="col-span-3">
            <p className="font-medium">{blog.title}</p>
          </div>

          {/* Description */}
          <div className="col-span-5 text-sm text-gray-600">
            {blog.description}
          </div>

          {/* Actions */}
          <div className="col-span-2 text-right !space-x-2">
            <button className="text-blue-600 hover:underline text-lg"><EditIcon/></button>
            <button className="text-red-600 hover:underline text-lg"><DeleteIcon/></button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default BlogListPage;




