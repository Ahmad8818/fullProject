// import React, { useEffect, useState } from 'react';
// import { getData } from '../../utils/api';
// // import { Link } from 'react-router-dom'; // Keep this in mind for real navigation

// // --- 1. MOCK DATA ---

//  const getPlainText = (html) => {
//   const tempDiv = document.createElement("div");
//   tempDiv.innerHTML = html;
//   return tempDiv.textContent || tempDiv.innerText || "";
// };

// const SmallArticleCard = ({ category, title,   author,   isLast, images ,description, createdAt}) => {
//     return (
//         <div className={`!py-4 ${!isLast ? 'border-b border-gray-200' : ''}`}>
//             <div className="flex justify-between items-center !mb-1">
//                 <span className="text-xs font-bold uppercase tracking-wider text-white bg-green-600 !px-2 !py-0.5 rounded">
//                     {category}
//                 </span>
//                 <span className="text-xs text-gray-500 hidden sm:block">
//                     <span className="text-blue-500 font-semibold cursor-pointer">🌁 Follow Us</span>
//                 </span>
//             </div>
            
//             <h4 className="text-lg font-extrabold text-gray-900 leading-tight !mb-2 hover:text-blue-600 transition duration-300 cursor-pointer">
//                 {title}
//             </h4>
//             <p className="text-sm text-gray-600 !mb-3 line-clamp-2">
//                 {getPlainText(description)}
//             </p>

//             <div className="flex items-center text-xs text-gray-500">
//                 <img 
//                     src={images[0]} 
//                     alt={author} 
//                     className="w-6 h-6 rounded-full !mr-2 object-cover border border-gray-300"
//                 />
//                 {/* <span className="font-semibold text-gray-800">{images}</span>  */}
//                 <span className="!mx-1">•</span> 
//                 <span>{createdAt?.split("T")[0]}</span>
//             </div>
//         </div>
//     );
// };

// // --- 3. MAIN APP COMPONENT ---

// function BlogData() {
//     // const { mainPost, sidePosts } = featuredData;
//      const [getBlog, setBlog]= useState([])
//      const mainPost = getBlog[0]; // first post
//     const sidePosts = getBlog.slice(1); // rest of the posts
//     useEffect(()=>{
//         getData(`/api/blog/`).then((res)=>{
//     setBlog(res?.data)
//         })
//     },[])
//     // NOTE: For a real app, wrap the entire return content in <BrowserRouter> in your index.js
    
//     return (
//         <div className="min-h-screen bg-gray-50 font-sans">
            
             

//             {/* Main Content Area: Featured Articles Section */}
//             <section className="featured-articles-section max-w-7xl !mx-auto !py-10 !px-4 sm:!px-6 lg:!px-8">
                
//                 <h2 className="text-3xl font-extrabold text-gray-900 !mb-8 text-center sm:text-left">
//                     Featured Articles
//                 </h2>

//                 {/* Grid Container for Responsive 2-Column Layout */}
//                 <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
                    
//                     {/* === LEFT COLUMN: Large Featured Post (3/5 width on desktop) === */}
//                     <article className="lg:col-span-3 bg-white !p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-500 cursor-pointer">
                        
//                         {/* Image Wrapper */}
//                         <div className="!mb-4 overflow-hidden h-[70vh] object-cover rounded-lg">
//                             <img 
//                                 src={mainPost?.images[0]} 
//                                 alt={mainPost?.title} 
//                                 className="w-full h-auto object-cover transform transition duration-500 hover:scale-105"
//                             />
//                         </div>
                        
//                         <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-snug !mb-3 hover:text-blue-600 transition duration-300">
//                             {mainPost?.title}
//                         </h3>
                        
//                         <p className="text-base text-gray-700 !mb-6 line-clamp-3">
//                              {mainPost && getPlainText(mainPost.description || "")}
//                         </p>

                         
//                     </article>

//                     {/* === RIGHT COLUMN: Small Article List (2/5 width on desktop) === */}
//                     <div className="lg:col-span-2 bg-white !p-6 rounded-xl shadow-lg divide-y divide-gray-100">
//                         {getBlog.map((post, index) => (
//                             <SmallArticleCard 
//                                 key={post.id}
//                                 {...post}
//                                 isLast={index === sidePosts?.length - 1}
//                             />
//                         ))}
//                     </div>

//                 </div>
//             </section>
            
             
//         </div>
//     );
// }

// export default BlogData;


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
  useEffect(() => {
    getData(`/api/blog/`).then((res) => {
      setBlogs(res?.data || []);
      if (res?.data?.length) setMainPost(res.data[0]); // first post as main
    });
  }, []);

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

