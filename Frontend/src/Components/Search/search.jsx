


//working data

// import React, { useState, useContext, useEffect, useRef } from "react";
// import "../Search/style.css";
// import Button from "@mui/material/Button";
// import { IoSearch } from "react-icons/io5";
// import CircularProgress from "@mui/material/CircularProgress";
// import { myContext } from "../../App.jsx";
// import { postData } from "../../utils/api.js";
// import { useNavigate } from "react-router-dom";

// const Search = () => {
//   const context = useContext(myContext);
//   const navigate = useNavigate();

//   const [searchVal, setSearchVal] = useState("");
//   const [isLoading, setIsLoading] = useState(false);
//   const [suggestions, setSuggestions] = useState([]);
//   const [showDropdown, setShowDropdown] = useState(false);
//   const [activeIndex, setActiveIndex] = useState(-1); // for keyboard navigation

//   const debounceRef = useRef(null);
//   const wrapperRef = useRef(null);

//   // Input change with debounce
//   const onChangeInput = (e) => {
//     const value = e.target.value.trimStart();
//     setSearchVal(value);

//     if (debounceRef.current) clearTimeout(debounceRef.current);

//     if (value.trim().length < 2) {
//       setSuggestions([]);
//       setShowDropdown(false);
//       return;
//     }

//     debounceRef.current = setTimeout(() => {
//       fetchSuggestions(value);
//     }, 400);
//   };

//   // Fetch API
//   const fetchSuggestions = async (query) => {
//     try {
//       const obj = { page: 1, limit: 10, query: query.trim() };
//       const res = await postData(`/api/product/search`, obj);

//       if (res?.product && res.product.length > 0) {
//         setSuggestions(res.product);
//         setShowDropdown(true);
//         context?.setSearchData(res)
//       } else {
//         setSuggestions([]);
//         setShowDropdown(false);
//       }
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   // Main search
//   const handleSearch = () => {
//     const query = searchVal.trim();
//     if (!query) return;

//     setIsLoading(true);
//     const obj = { page: 1, limit: 30, query };

//     postData(`/api/product/search`, obj).then((res) => {
//       context?.setSearchData(res);
//       setTimeout(() => {
//         setIsLoading(false);
//         navigate("/searchPage");
//       }, 800);
//       setSearchVal("")
//     });
//   };

//   // Handle keyboard navigation + Enter
//   const handleKeyDown = (e) => {
//     if (e.key === "ArrowDown") {
//       e.preventDefault();
//       setActiveIndex((prev) =>
//         prev < suggestions.length - 1 ? prev + 1 : prev
//       );
//     } else if (e.key === "ArrowUp") {
//       e.preventDefault();
//       setActiveIndex((prev) => (prev > 0 ? prev - 1 : 0));
//     } else if (e.key === "Enter") {
//       e.preventDefault();
//       if (activeIndex >= 0 && suggestions[activeIndex]) {
//         setSearchVal(suggestions[activeIndex].name);
//         setShowDropdown(false);
//         handleSearch();
//       } else {
//         handleSearch();
//       }
//     }
//   };

//   // Close dropdown when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (e) => {
//       if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
//         setShowDropdown(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   // Highlight matched part of text
//   const highlightMatch = (text, query) => {
//     if (!query) return text;
//     const regex = new RegExp(`(${query})`, "gi");
//     return text.replace(regex, "<strong>$1</strong>");
//   };

//   return (
//     <div ref={wrapperRef} className="relative w-full">
//       <div className="searchBox bg-[#e5e5e5] w-full h-[50px] rounded-[8px] relative p-2">
//         <input
//           value={searchVal}
//           onChange={onChangeInput}
//           onKeyDown={handleKeyDown}
//           type="text"
//           placeholder="Search for Products"
//           className="w-[25vw] h-[50px] focus:outline-none bg-inherit p-2 text-[15px]"
//           onFocus={() => {
//             if (suggestions.length > 0) setShowDropdown(true);
//           }}
//         />

//         <Button
//           onClick={handleSearch}
//           className="!text-black !absolute top-[8px] right-[5px] z-50 !w-[37px] !min-w-[37px] h-[37px] !rounded-full"
//         >
//           {isLoading ? (
//             <CircularProgress color="inherit" size={20} />
//           ) : (
//             <IoSearch className="text-black text-[22px]" />
//           )}
//         </Button>
//       </div>

//       {/* Dropdown */}
//       {showDropdown && (
//         <div className="absolute top-[55px] w-full bg-white shadow-lg rounded-xl max-h-[350px] overflow-y-auto z-150 border border-gray-200">
//           {suggestions.map((item, index) => (
//             <div
//               key={index}
//               onMouseEnter={() => setActiveIndex(index)}
//               onClick={() => {
//                 setSearchVal(item.name);
//                 setShowDropdown(false);
//                 handleSearch();
//               }}
//               className={`flex items-start gap-3 !p-3 cursor-pointer transition-all duration-150 ${
//                 activeIndex === index ? "bg-gray-100" : "hover:bg-gray-50"
//               }`}
//             >
//               <IoSearch className="text-gray-400 !mt-[3px]" size={18} />

//               <div className="flex flex-col w-[90%]">
//                 <span
//                   className="text-gray-800 text-[15px] font-medium leading-tight truncate"
//                   dangerouslySetInnerHTML={{
//                     __html: highlightMatch(item.name, searchVal),
//                   }}
//                 />
//                 <span className="text-[12px] text-gray-500 !mt-[2px]">
//                   {item.catName.substr(0,20)}
//                   {/* {item.subCat ? ` → ${item.subCat}` : ""} */}
//                   {/* {item.thirdSubCat ? ` → ${item.thirdSubCat}` : ""} */}
//                 </span>
//               </div>
//             </div>
//           ))}

//           {suggestions.length === 0 && (
//             <div className="p-3 text-gray-500 text-sm text-center">
//               No results found
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// export default Search;










import React, { useState, useContext, useEffect, useRef } from "react";
import "../Search/style.css";
import Button from "@mui/material/Button";
import { IoSearch } from "react-icons/io5";
import CircularProgress from "@mui/material/CircularProgress";
import { myContext } from "../../App.jsx";
import { postData } from "../../utils/api.js";
import { useNavigate } from "react-router-dom";
import { FaBullseye } from "react-icons/fa";

const Search = () => {
  const context = useContext(myContext);
  const navigate = useNavigate();

  const [searchVal, setSearchVal] = useState("");
  const [typedValue, setTypedValue] = useState(""); //   user-typed text
  const [isLoading, setIsLoading] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1); // keyboard navigation

  const debounceRef = useRef(null);
  const wrapperRef = useRef(null);

  // Handle input with debounce
  const onChangeInput = (e) => {
    const value = e.target.value.trimStart();
    setSearchVal(value);
    setTypedValue(value); // remember user input
    if (debounceRef.current) clearTimeout(debounceRef.current);

    if (value.trim().length < 2) {
      setSuggestions([]);
      setShowDropdown(false);
      return;
    }

    debounceRef.current = setTimeout(() => {
      fetchSuggestions(value);
    }, 400);
  };

  // Fetch suggestions from backend
  const fetchSuggestions = async (query) => {
    try {
      const obj = { page: 1, limit: 10, query: query.trim() };
      const res = await postData(`/api/product/search`, obj);

      if (res?.product && res.product.length > 0) {
        setSuggestions(res.product);
        setShowDropdown(true);
        context?.setSearchData(res);
      } else {
        setSuggestions([]);
        setShowDropdown(false);
      }
    } catch (err) {
      console.error(err);
    }
  };
//todo:test
const handleSearch = async () => {
  const query = searchVal.trim();
  if (!query) return;

  setIsLoading(true);
  const obj = { page: 1, limit: 30, query };

  try {
    const res = await postData(`/api/product/search`, obj);
    context?.setSearchData(res);

    setTimeout(() => {
      setIsLoading(false);
      context?.setOpenSearchPannel(FaBullseye);
      navigate("/searchPage");
    }, 800);
  } catch (error) {
    console.error("Error searching products:", error);
    context?.alertBox("error", "Failed to search products");
    setIsLoading(false);
  }
};

  // Main search action
  // const handleSearch = () => {
  //   const query = searchVal.trim();
  //   if (!query) return;

  //   setIsLoading(true);
  //   const obj = { page: 1, limit: 30, query };

  //   postData(`/api/product/search`, obj).then((res) => {
  //     context?.setSearchData(res);
  //     setTimeout(() => {
  //       setIsLoading(false);
  //       context?.setOpenSearchPannel(FaBullseye)
  //       navigate("/searchPage");
  //     }, 800);
  //   });
  // };

  // Handle Enter + Arrow key navigation
  const handleKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) =>
        prev < suggestions.length - 1 ? prev + 1 : 0
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        prev > 0 ? prev - 1 : suggestions.length - 1
      );
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (activeIndex >= 0 && suggestions[activeIndex]) {
        const selected = suggestions[activeIndex];
        navigate(`/productDetail/${selected._id}`);
        setSearchVal("");
        setTypedValue("");
        setShowDropdown(false);
      } else {
        handleSearch();
      }
    }
  };

  // Update preview in input when navigating with arrow keys
  useEffect(() => {
    if (activeIndex >= 0 && suggestions[activeIndex]) {
      setSearchVal(suggestions[activeIndex].name);
    } else {
      setSearchVal(typedValue);
    }
  }, [activeIndex]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setShowDropdown(false);
        setSearchVal(typedValue); // reset text
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [typedValue]);

  // Highlight matched query in dropdown
  const highlightMatch = (text, query) => {
    if (!query) return text;
    const regex = new RegExp(`(${query})`, "gi");
    return text.replace(regex, "<strong>$1</strong>");
  };

  return (
    <div ref={wrapperRef} className="relative w-full">
      <div className="searchBox bg-[#e5e5e5] w-full h-[50px] rounded-[8px] relative p-2">
        <input
          value={searchVal}
          onChange={onChangeInput}
          onKeyDown={handleKeyDown}
          type="text"
          placeholder="Search for Products"
          className="w-[25vw] h-[50px] focus:outline-none bg-inherit p-2 text-[15px]"
          onFocus={() => {
            if (suggestions.length > 0) setShowDropdown(true);
          }}
        />

        <Button
          onClick={handleSearch}
          className="!text-black !absolute top-[8px] right-[5px] z-50 !w-[37px] !min-w-[37px] h-[37px] !rounded-full"
        >
          {isLoading ? (
            <CircularProgress color="inherit" size={20} />
          ) : (
            <IoSearch className="text-black text-[22px]" />
          )}
        </Button>
      </div>

      {/* Dropdown */}
      {showDropdown && (
        <div className="absolute top-[55px] w-full bg-white shadow-lg rounded-xl max-h-[350px] overflow-y-auto z-150 border border-gray-200">
          {suggestions.map((item, index) => (
            <div
              key={index}
              onMouseEnter={() => setSearchVal(item.name)}
              onMouseLeave={() => setSearchVal(typedValue)}
              onClick={() => {
                navigate(`/productListing/productDetail/${item._id}`);
                setSearchVal("");
                setTypedValue("");
                setShowDropdown(false);
              }}
              className={`flex items-start gap-3 !p-3 cursor-pointer transition-all duration-150 ${
                activeIndex === index ? "bg-gray-100" : "hover:bg-gray-50"
              }`}
            >
              <IoSearch className="text-gray-400 !mt-[3px]" size={18} />

              <div className="flex flex-col w-[90%]">
                <span
                  className="text-gray-800 text-[15px] font-medium leading-tight truncate"
                  dangerouslySetInnerHTML={{
                    __html: highlightMatch(item.name, typedValue),
                  }}
                />
                <span className="text-[12px] text-gray-500 !mt-[2px]">
                  {item.catName?.substr(0, 20)}
                </span>
              </div>
            </div>
          ))}

          {suggestions.length === 0 && (
            <div className="p-3 text-gray-500 text-sm text-center">
              No results found
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Search;



