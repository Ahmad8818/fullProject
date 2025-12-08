 


import React, { useContext, useEffect, useState } from 'react';
import { getData } from '../../utils/api';
import { myContext } from '../../App';

const getPlainText = (html) => {
  const tempDiv = document.createElement("div");
  tempDiv.innerHTML = html;
  return tempDiv.textContent || tempDiv.innerText || "";
};

const SmallArticleCard = ({ title, description, images, createdAt, onClick }) => {
  return (
    <div className="!py-4 border-b border-gray-200 cursor-pointer hover:bg-gray-50" onClick={onClick}>
      <h4 className="text-lg font-extrabold text-gray-900 leading-tight !mb-2 hover:text-[#ff5252] transition duration-300">
        {title}
      </h4>
      <p className="text-sm text-gray-600 !mb-3 line-clamp-2">
        {getPlainText(description)}
      </p>
      <div className="flex items-center text-xs text-gray-500">
        <img 
          src={images[0]} 
          alt={title} 
          className="w-6 h-6 rounded-full !mr-2 object-cover border border-gray-300"
        />
        <span className="!mx-1">•</span> 
        <span>{new Date(createdAt).toLocaleDateString()}</span>
      </div>
    </div>
  );
};

function BlogData() {
  const [blogs, setBlogs] = useState([]);
  const [mainPost, setMainPost] = useState(null);
const context = useContext(myContext)
//todo:test
useEffect(() => {
  const fetchBlogs = async () => {
    try {
      const res = await getData(`/api/blog/`);
      const data = res?.data || [];
      setBlogs(data);

      if (data.length > 0) {
        setMainPost(data[0]); // first post as main
      }
    } catch (error) {
      console.error("Error fetching blogs:", error);
      alertBox("error", "Failed to fetch blogs");
    }
  };

  fetchBlogs();
}, []);

  // useEffect(() => {
  //   getData(`/api/blog/`).then((res) => {
  //     setBlogs(res?.data || []);
  //     if (res?.data?.length) setMainPost(res.data[0]); // first post as main
  //   });
  // }, []);

  const sidePosts = blogs.filter(post => post._id !== mainPost?._id);

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <section className="featured-articles-section max-w-7xl !mx-auto !py-10 !px-4 sm:!px-6 lg:!px-8">
        <h2 className="text-3xl font-extrabold text-gray-900 !mb-8 text-center sm:text-left">
          Featured Articles
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* LEFT COLUMN */}
          {mainPost && (
            <article className=" lg:col-span-3 bg-white !p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-500 cursor-pointer">
              <div className="!mb-4 overflow-hidden h-[70vh] rounded-lg">
                <img 
                  src={mainPost.images[0]} 
                  alt={mainPost.title} 
                  className="w-full h-full object-cover transform transition duration-500 hover:scale-105"
                />
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-snug !mb-3 hover:text-[#ff5252] transition duration-300">
                {mainPost.title}
              </h3>
              <p className="text-base text-gray-700 !mb-6 line-clamp-3">
                {getPlainText(mainPost.description)}
              </p>
              <div className="flex items-center text-sm text-gray-500">
                <img 
                  src={mainPost.images[0]} 
                  alt={mainPost.title} 
                  className="w-8 h-8 rounded-full !mr-3 object-cover border-2 border-blue-500"
                />
                <span className="font-bold text-gray-800 hover:text-[#ff5252] transition duration-300">{mainPost.title}</span>
                <span className="!mx-1">•</span>
                <span>{new Date(mainPost.createdAt).toLocaleDateString()}</span>
              </div>
            </article>
          )}

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-2 bg-white !p-6 rounded-xl shadow-lg divide-y divide-gray-100">
            {sidePosts.map(post => (
              <SmallArticleCard 
                key={post._id}
                {...post}
                onClick={() => setMainPost(post)}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default BlogData;

