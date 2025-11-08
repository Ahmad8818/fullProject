// src/App.js

import React, { useEffect, useState } from 'react';
import { getData } from '../../utils/api';
// import { Link } from 'react-router-dom'; // Keep this in mind for real navigation

// --- 1. MOCK DATA ---
const featuredData = {
    mainPost: {
        id: 'main-post',
        title: "Pellentesque imperdiet finibus ultrices.",
        summary: "Nunc nec maleuada nulla, vel est finibus ex, quis malesuada. Prota odio sed massa. Maec porta feugiat maximus, et hendrerit sapien dapibus sit amet maecenas mattis vitae.",
        author: "John Mark",
        date: "Oct 28, 2025",
        imageUrl: "/image_3421f2.png" // Use the path to your uploaded image or a placeholder
    },
    sidePosts: [
        {
            id: 'side-1', category: "SOCIETY", 
            title: "Nunc nec justo iodo porttitar auctor lacus.",
            summary: "Sed aliquet neque eros. Nulla diam velit, feugiat ac ipsum quis, porttitor pretium tellus.",
            author: "Jane Doe", date: "Oct 27, 2025",
        },
        {
            id: 'side-2', category: "TECHNOLOGY", 
            title: "Sollicitudin non tincidunt ac erat.",
            summary: "Iaculisat et. Porta id amet lectus blandit. Faucibus neque et, at porttitor est. Ut eu ullamcorper ex, ut venenatis tellus.",
            author: "Alex Smith", date: "Oct 25, 2025",
        },
        {
            id: 'side-3', category: "TRENDS IN BUSINESS", 
            title: "Pellentesque imperdiet finibus ultrices.",
            summary: "Sed eu dui est. Integer commodo mattis neque, et interdum felis scelerisque eu. Duis eu molestie.",
            author: "Sarah Lee", date: "Oct 22, 2025",
        }
    ]
};

// --- 2. COMPONENTS (Defined inside App.js for a single page) ---

// Small Article Card Component (Right Column Items)
const SmallArticleCard = ({ category, title, summary, author, date, isLast }) => {
    return (
        <div className={`!py-4 ${!isLast ? 'border-b border-gray-200' : ''}`}>
            <div className="flex justify-between items-center !mb-1">
                <span className="text-xs font-bold uppercase tracking-wider text-white bg-green-600 !px-2 !py-0.5 rounded">
                    {category}
                </span>
                <span className="text-xs text-gray-500 hidden sm:block">
                    <span className="text-blue-500 font-semibold cursor-pointer">🌁 Follow Us</span>
                </span>
            </div>
            
            <h4 className="text-lg font-extrabold text-gray-900 leading-tight !mb-2 hover:text-blue-600 transition duration-300 cursor-pointer">
                {title}
            </h4>
            <p className="text-sm text-gray-600 !mb-3 line-clamp-2">
                {summary}
            </p>

            <div className="flex items-center text-xs text-gray-500">
                <img 
                    src="/avatar.jpg" 
                    alt={author} 
                    className="w-6 h-6 rounded-full !mr-2 object-cover border border-gray-300"
                />
                <span className="font-semibold text-gray-800">{author}</span> 
                <span className="!mx-1">•</span> 
                <span>{date}</span>
            </div>
        </div>
    );
};

// --- 3. MAIN APP COMPONENT ---

function BlogData() {
    const { mainPost, sidePosts } = featuredData;
     const [getBlog, setBlog]= useState([])
    useEffect(()=>{
        getData(`/api/blog/`).then((res)=>{
    setBlog(res?.data)
        })
    },[])
    // NOTE: For a real app, wrap the entire return content in <BrowserRouter> in your index.js
    
    return (
        <div className="min-h-screen bg-gray-50 font-sans">
            
             

            {/* Main Content Area: Featured Articles Section */}
            <section className="featured-articles-section max-w-7xl !mx-auto !py-10 !px-4 sm:!px-6 lg:!px-8">
                
                <h2 className="text-3xl font-extrabold text-gray-900 !mb-8 text-center sm:text-left">
                    Featured Articles
                </h2>

                {/* Grid Container for Responsive 2-Column Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
                    
                    {/* === LEFT COLUMN: Large Featured Post (3/5 width on desktop) === */}
                    <article className="lg:col-span-3 bg-white !p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-500 cursor-pointer">
                        
                        {/* Image Wrapper */}
                        <div className="!mb-4 overflow-hidden rounded-lg">
                            <img 
                                src={mainPost.imageUrl} 
                                alt={mainPost.title} 
                                className="w-full h-auto object-cover transform transition duration-500 hover:scale-105"
                            />
                        </div>
                        
                        <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-snug !mb-3 hover:text-blue-600 transition duration-300">
                            {mainPost.title}
                        </h3>
                        
                        <p className="text-base text-gray-700 !mb-6 line-clamp-3">
                            {mainPost.summary}
                        </p>

                        {/* Author/Meta */}
                        <div className="flex items-center text-sm text-gray-500">
                            <img 
                                src="/avatar.jpg" 
                                alt={mainPost.author} 
                                className="w-8 h-8 rounded-full !mr-3 object-cover border-2 border-blue-500"
                            />
                            <span className="font-bold text-gray-800">{mainPost.author}</span> 
                            <span className="!mx-1">•</span> 
                            <span>{mainPost.date}</span>
                        </div>
                    </article>

                    {/* === RIGHT COLUMN: Small Article List (2/5 width on desktop) === */}
                    <div className="lg:col-span-2 bg-white !p-6 rounded-xl shadow-lg divide-y divide-gray-100">
                        {sidePosts.map((post, index) => (
                            <SmallArticleCard 
                                key={post.id}
                                {...post}
                                isLast={index === sidePosts.length - 1}
                            />
                        ))}
                    </div>

                </div>
            </section>
            
            {/* Footer (Placeholder) */}
            {/* <footer className="bg-gray-800 text-white !mt-10 !py-6">
                <div className="max-w-7xl !mx-auto !px-4 text-center text-sm">
                    <p>&copy; 2025 The Wonderful Blog. Built with React and Tailwind CSS.</p>
                </div>
            </footer> */}
        </div>
    );
}

export default BlogData;