import axios from "axios";
const apiUrl = import.meta.env.VITE_API_URL;
export const postData = async (url, formData) => {
    try {
      const response = await fetch(apiUrl + url, {
      method:'post',
      headers:{
        'Authorization':`Bearer ${localStorage.getItem("token")}`, // include your api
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

