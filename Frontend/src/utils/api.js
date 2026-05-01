// import axios from "axios";
// const apiUrl = import.meta.env.VITE_API_URL || 'https://backend-ecamp-one.vercel.app';
// export const postData = async (url, formData) => {
//     try {
//       const response = await fetch(apiUrl + url, {
//       method:'post',
//       headers:{
//         //'Authorization':`Bearer ${localStorage.getItem("token")}`, // include your api
//         'Authorization':`Bearer ${localStorage.getItem("accessToken")}`, // include your api
//         'Content-Type':`application/json`, //adjust the content type as method
//       },
//       body:JSON.stringify(formData)
//       }) ;
//       if(response.ok){
//         const data = await response.json();
//         return data
//       }else{
//         const errorData = await response.json();
//         return errorData
//       }
//     } catch (error) {
//       console.error('Error:',error)  
//     }
// }
// export const getData = async (url, formData) => {
//     try {
//       const params = {
//          headers:{
//         'Authorization': `Bearer ${localStorage.getItem("accessToken")}`, // include your api
//         'Content-Type':`application/json`, //adjust the content type as method
//       },
//       }
//      const {data} = await axios.get( apiUrl + url, params )

//      return data;
//     } catch (error) {
//       console.error('Error:',error)  
//       return error
//     }
// }

// // export const uploadImages = async (url , updateData) => {
// //   const token = localStorage.getItem("accessToken")
// //    const params = {
// //          headers:{
// //         'Authorization': `Bearer ${token}`, // include your api
// //         'Content-Type':'multipart/form-data', //adjust the content type as method
// //       },
// // }
// //      var response;
// //     await  axios.put(apiUrl + url, updateData, params).then((res)=>{
// //         response = res;
// //       console.log(response)

// //     })
// //      return response;



// //  }



// export const uploadImages = async (url, updateData) => { //test check
//   const token = localStorage.getItem("accessToken");

//   const params = {
//     headers: {
//       'Authorization': `Bearer ${token}`,
//       'Content-Type': 'multipart/form-data',
//     },
//   };

//   try {
//     const response = await axios.put(apiUrl + url, updateData, params);
//     console.log(response);
//     return response;
//   } catch (error) {
//     console.error("Image upload failed:", error);
//     return error;
//   }
// };

// //  export const editData = async (url , updateData) => {
// //   const token = localStorage.getItem("accessToken")
// //    const params = {
// //          headers:{
// //         'Authorization': `Bearer ${token}`, // include your api
// //         'Content-Type':'application/json', //adjust the content type as method
// //       },
// // }
// //      var response;
// //     await  axios.put(apiUrl + url, updateData, params).then((res)=>{
// //         response = res;
// //       console.log(response)

// //     })
// //      return response;



// //  }



// export const editData = async (url, updateData) => {  // test check
//   const token = localStorage.getItem("accessToken");

//   const params = {
//     headers: {
//       'Authorization': `Bearer ${token}`,
//       'Content-Type': 'application/json',
//     },
//   };

//   try {
//     const response = await axios.put(apiUrl + url, updateData, params);
//     console.log(response);
//     return response;
//   } catch (error) {
//     console.error("Edit request failed:", error);
//     return error;
//   }
// };

// //  export const deleteData = async (url) => {
// //   const token = localStorage.getItem("accessToken")

// //   const params = {
// //          headers:{
// //         'Authorization': `Bearer ${token}`, // include your api
// //         'Content-Type':'application/json', //adjust the content type as method
// //       },
// // }
// //   const {res} = await axios.delete( apiUrl + url, params)
// //   return res
// //  }



// export const deleteData = async (url) => {    // test check
//   const token = localStorage.getItem("accessToken");

//   const params = {
//     headers: {
//       'Authorization': `Bearer ${token}`,
//       'Content-Type': 'application/json',
//     },
//   };

//   try {
//     const response = await axios.delete(apiUrl + url, params);
//     console.log(response);
//     return response;
//   } catch (error) {
//     console.error("Delete request failed:", error);
//     return error;
//   }
// };

//  export const deleteAllData = async (url, updateData = {}) => {
//   const token = localStorage.getItem("accessToken");

//   try {
//     const response = await axios.delete(apiUrl + url, {
//       headers: {
//         "Authorization": `Bearer ${token}`,
//         "Content-Type": "application/json",
//       },
//       data: updateData, 
//     });

//     return response.data;
//   } catch (err) {
//     console.error("Delete error:", err.response?.data || err.message);
//     throw err;
//   }
// };


// //  export const deleteImages = async (url , image) => {
// //   const token = localStorage.getItem("accessToken")
// //    const params = {
// //          headers:{
// //         'Authorization': `Bearer ${token}`, // include your api
// //         'Content-Type':'application/json', //adjust the content type as method
// //       },
// // }
// //      var response;
// //     await  axios.delete(apiUrl + url,  params).then((res)=>{
// //         response = res;
// //       console.log(response)

// //     })
// //      return response;



// //  }

// export const deleteImages = async (url, image) => { // test check
//   const token = localStorage.getItem("accessToken");

//   try {
//     const response = await axios.delete(apiUrl + url, {
//       headers: {
//         'Authorization': `Bearer ${token}`,
//         'Content-Type': 'application/json',
//       },
//       data: image   // send image in request body
//     });

//     console.log(response);
//     return response;
//   } catch (error) {
//     console.error("Delete image error:", error);
//     return error;
//   }
// };



import axios from "axios";

const apiUrl = import.meta.env.VITE_API_URL
// || 'https://backend-ecamp-one.vercel.app';
/**
 * Generates clean headers for API calls.
 * Prevents "Bearer null" errors that trigger CORS preflight failures.
 */
const getHeaders = (isMultipart = false) => {
  const token = localStorage.getItem("accessToken");

  const headers = {
    'Content-Type': isMultipart ? 'multipart/form-data' : 'application/json',
  };

  // Only attach Authorization if the token exists and isn't the string "null" or "undefined"
  if (token && token !== "null" && token !== "undefined") {
    headers['Authorization'] = `Bearer ${token}`;
  }

  return headers;
};

// --- API Functions ---

export const postData = async (url, formData) => {
  try {
    const response = await fetch(apiUrl + url, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(formData)
    });

    if (response.ok) {
      return await response.json();
    } else {
      return await response.json();
    }
  } catch (error) {
    console.error('Post Error:', error);
  }
};

export const getData = async (url) => {
  try {
    const { data } = await axios.get(apiUrl + url, {
      headers: getHeaders()
    });
    return data;
  } catch (error) {
    console.error('Get Error:', error);
    return error;
  }
};

export const uploadImages = async (url, updateData) => {
  try {
    const response = await axios.put(apiUrl + url, updateData, {
      headers: getHeaders(true) // Set to true for multipart
    });
    console.log("Upload Success:", response);
    return response;
  } catch (error) {
    console.error("Image upload failed:", error);
    return error;
  }
};

export const editData = async (url, updateData) => {
  try {
    const response = await axios.put(apiUrl + url, updateData, {
      headers: getHeaders()
    });
    console.log("Edit Success:", response);
    return response;
  } catch (error) {
    console.error("Edit request failed:", error);
    return error;
  }
};

export const deleteData = async (url) => {
  try {
    const response = await axios.delete(apiUrl + url, {
      headers: getHeaders()
    });
    console.log("Delete Success:", response);
    return response;
  } catch (error) {
    console.error("Delete request failed:", error);
    return error;
  }
};

export const deleteAllData = async (url, updateData = {}) => {
  try {
    const response = await axios.delete(apiUrl + url, {
      headers: getHeaders(),
      data: updateData, // Send data in body for DELETE if required
    });
    return response.data;
  } catch (err) {
    console.error("Delete All error:", err.response?.data || err.message);
    throw err;
  }
};

export const deleteImages = async (url, image) => {
  try {
    const response = await axios.delete(apiUrl + url, {
      headers: getHeaders(),
      data: image // send image data in request body
    });
    console.log("Image Delete Success:", response);
    return response;
  } catch (error) {
    console.error("Delete image error:", error);
    return error;
  }
};

/**
 * Cloudinary Transformation Helper
 * Appends auto-format, auto-quality, and optional width to URLs.
 */
export const transformCloudinaryUrl = (url, transformations = "q_auto,f_auto,w_500") => {
  if (!url || typeof url !== "string" || !url.includes("cloudinary.com")) return url;
  // If transformations already exist, return original or merge (keeping it simple for now)
  if (url.includes("/upload/q_auto")) return url;
  return url.replace("/upload/", `/upload/${transformations}/`);
};