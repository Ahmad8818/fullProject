
//idea:github code 
import axios from "axios";
const apiUrl = import.meta.env.VITE_API_URL 
// || 'https://backend-ecamp-one.vercel.app';


export const postData = async (url, formData) => {
    try {
      const response = await fetch(apiUrl + url, {
      method:'post',
      headers:{
        'Authorization':`Bearer ${localStorage.getItem("accessToken")}`, // include your api
        'Content-Type':`application/json`, //adjust the content type as method
      },
      body:JSON.stringify(formData)
      }) ;
      if(response.ok){
        const data = await response.json();
        return data
      }else{
        const errorData = await response.json();
        return errorData
      }
    } catch (error) {
      console.error('Error:',error)  
    }
}
export const getData = async (url, formData) => {
    try {
      const params = {
         headers:{
        'Authorization': `Bearer ${localStorage.getItem("accessToken")}`, // include your api
        'Content-Type':`application/json`, //adjust the content type as method
      },
      }
     const {data} = await axios.get( apiUrl + url, params )
     
     return data;
    } catch (error) {
      console.error('Error:',error)  
      return error
    }
}
//todo:test
// Upload new images (POST)
export const postImages = async (url, formData) => {
  const token = localStorage.getItem("accessToken");
  const params = {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "multipart/form-data",
    },
  };

  try {
    const response = await axios.post(apiUrl + url, formData, params);
    console.log("postImages response:", response);
    return response;
  } catch (error) {
    console.error("postImages failed:", error);
    return { error, message: "Image upload failed" };
  }
};

// Update existing images (PUT)
export const uploadImages = async (url, updateData) => {
  const token = localStorage.getItem("accessToken");
  const params = {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "multipart/form-data",
    },
  };

  try {
    const response = await axios.put(apiUrl + url, updateData, params);
    console.log("uploadImages response:", response);
    return response;
  } catch (error) {
    console.error("uploadImages failed:", error);
    return { error, message: "Image update failed" };
  }
};

// Update JSON data (PUT)
export const editData = async (url, updateData) => {
  const token = localStorage.getItem("accessToken");
  const params = {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  };

  try {
    const response = await axios.put(apiUrl + url, updateData, params);
    console.log("editData response:", response);
    return response;
  } catch (error) {
    console.error("editData failed:", error);
    return { error, message: "Data update failed" };
  }
};

// Delete JSON data (DELETE)
export const deleteData = async (url) => {
  const token = localStorage.getItem("accessToken");
  const params = {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  };

  try {
    const response = await axios.delete(apiUrl + url, params);
    console.log("deleteData response:", response);
    return response;
  } catch (error) {
    console.error("deleteData failed:", error);
    return { error, message: "Delete failed" };
  }
};

// Delete with request body (DELETE)
export const deleteAllData = async (url, updateData = {}) => {
  const token = localStorage.getItem("accessToken");

  try {
    const response = await axios.delete(apiUrl + url, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      data: updateData,
    });

    console.log("deleteAllData response:", response);
    return response.data;
  } catch (err) {
    console.error("deleteAllData failed:", err.response?.data || err.message);
    return { error: err, message: "Delete failed" };
  }
};

// Delete images (DELETE)
export const deleteImages = async (url) => {
  const token = localStorage.getItem("accessToken");
  const params = {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  };

  try {
    const response = await axios.delete(apiUrl + url, params);
    console.log("deleteImages response:", response);
    return response;
  } catch (error) {
    console.error("deleteImages failed:", error);
    return { error, message: "Image deletion failed" };
  }
};

// export const uploadImages = async (url , updateData) => {
//   const token = localStorage.getItem("accessToken")
//    const params = {
//          headers:{
//         'Authorization': `Bearer ${token}`, // include your api
//         'Content-Type':'multipart/form-data', //adjust the content type as method
//       },
// }
//      var response;
//     await  axios.put(apiUrl + url, updateData, params).then((res)=>{
//         response = res;
//       console.log(response)

//     })
//      return response;



//  }
// export const postImages = async (url , formData) => {
//   const token = localStorage.getItem("accessToken")
//    const params = {
//          headers:{
//         'Authorization': `Bearer ${token}`, // include your api
//         'Content-Type':'multipart/form-data', //adjust the content type as method
//       },
// }
//      var response;
//     await  axios.post(apiUrl + url, formData, params).then((res)=>{
//         response = res;
//       console.log(response)

//     })
//      return response;



//  }
//  export const editData = async (url , updateData) => {
//   const token = localStorage.getItem("accessToken")
//    const params = {
//          headers:{
//         'Authorization': `Bearer ${token}`, // include your api
//         'Content-Type':'application/json', //adjust the content type as method
//       },
// }
//      var response;
//     await  axios.put(apiUrl + url, updateData,  params).then((res)=>{
//         response = res;
//       console.log(response)

//     })
//      return response;



//  }
//  export const deleteData = async (url , updateData) => {
//   const token = localStorage.getItem("accessToken")
//    const params = {
//          headers:{
//         'Authorization': `Bearer ${token}`, // include your api
//         'Content-Type':'application/json', //adjust the content type as method
//       },
// }
//      var response;
//     await  axios.delete(apiUrl + url,  params).then((res)=>{
//         response = res;
//       console.log(response)

//     })
//      return response;



//  }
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


//  export const deleteImages = async (url , image) => {
//   const token = localStorage.getItem("accessToken")
//    const params = {
//          headers:{
//         'Authorization': `Bearer ${token}`, // include your api
//         'Content-Type':'application/json', //adjust the content type as method
//       },
// }
//      var response;
//     await  axios.delete(apiUrl + url,  params).then((res)=>{
//         response = res;
//       console.log(response)

//     })
//      return response;



//  }

//todo:test
 