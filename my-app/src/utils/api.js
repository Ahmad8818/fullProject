import axios from "axios";
const apiUrl = import.meta.env.VITE_API_URL;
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

export const uploadImages = async (url , updateData) => {
  const token = localStorage.getItem("accessToken")
   const params = {
         headers:{
        'Authorization': `Bearer ${token}`, // include your api
        'Content-Type':'multipart/form-data', //adjust the content type as method
      },
}
     var response;
    await  axios.put(apiUrl + url, updateData, params).then((res)=>{
        response = res;
      console.log(response)

    })
     return response;



 }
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
 export const editData = async (url , updateData) => {
  const token = localStorage.getItem("accessToken")
   const params = {
         headers:{
        'Authorization': `Bearer ${token}`, // include your api
        'Content-Type':'application/json', //adjust the content type as method
      },
}
     var response;
    await  axios.put(apiUrl + url, updateData,  params).then((res)=>{
        response = res;
      console.log(response)

    })
     return response;



 }
 export const deleteData = async (url , updateData) => {
  const token = localStorage.getItem("accessToken")
   const params = {
         headers:{
        'Authorization': `Bearer ${token}`, // include your api
        'Content-Type':'application/json', //adjust the content type as method
      },
}
     var response;
    await  axios.delete(apiUrl + url,  params).then((res)=>{
        response = res;
      console.log(response)

    })
     return response;



 }
 export const deleteAllData = async (url, updateData = {}) => {
  const token = localStorage.getItem("accessToken");

  try {
    const response = await axios.delete(apiUrl + url, {
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      data: updateData, 
    });

    return response.data;
  } catch (err) {
    console.error("Delete error:", err.response?.data || err.message);
    throw err;
  }
};


 export const deleteImages = async (url , image) => {
  const token = localStorage.getItem("accessToken")
   const params = {
         headers:{
        'Authorization': `Bearer ${token}`, // include your api
        'Content-Type':'application/json', //adjust the content type as method
      },
}
     var response;
    await  axios.delete(apiUrl + url,  params).then((res)=>{
        response = res;
      console.log(response)

    })
     return response;



 }


export const postImages = async (url, formData) => {
  try {
    const token = localStorage.getItem("accessToken");

    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    };

    const response = await axios.post(`${apiUrl}${url}`, formData, config);
    console.log("Upload response:", response.data);

    return response;
  } catch (error) {
    console.error("Axios upload error:", error.response || error);
    throw error; // re-throw so caller can handle
  }
};