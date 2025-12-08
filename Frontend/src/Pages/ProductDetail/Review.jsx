import React, { useContext, useEffect, useState } from 'react'
import TextField from '@mui/material/TextField';
import Rating from '@mui/material/Rating';
import  Button  from '@mui/material/Button';
import { myContext } from '../../App';
import { getData, postData } from '../../utils/api';

const Review = (props) => {
  const context = useContext(myContext)
  const [review, setReview]= useState({
    images:"",
    name:"",
    rating:1,
    review:"",
    userId:"",
    productId:"",
  })
  const [data, setData]=useState([])
  useEffect(()=>{
console.log( "userId for Product",context?.userData?._id)
console.log( "userId for Productid",props?.productId)

setReview((prev)=>({
  ...prev,
  images:context?.userData?.avatar,
  name:context?.userData?.name,
  userId:context?.userData?._id,
  productId:props?.productId,
}))
    getReview()

  },[context?.userData, props])

  const onChangeInput = (e) => {
    setReview((prev) => ({
      ...prev,
      review: e.target.value,
    }));
  };
  const handleRatingChange = (event, newValue) => {
    setReview((prev) => ({
      ...prev,
      rating: newValue,
    }));
  };
  const getReview = async () => {
    try {
       await getData(`/api/user/getReview?productId=${props?.productId}`).then((res)=>{
    
    setData(res?.reviews)
    props.count(res?.reviews?.length)
  })
    } catch (error) {
       console.error("Error submitting review:", err);
    }
 
}
const handleSubmit = async (e) => {
  e.preventDefault(); // ✅ Prevent form refresh


  try {
    if(review?.review === ""){
  context.alertBox("error", "please add review ");
  return false
}
    const res = await postData(`/api/user/addReview`, review);

if (res?.success) {
      context.alertBox("success", res?.message);

      
      setReview((prev) => ({
        ...prev,
        rating: 0,
        review: "",
      }));
     await getReview();
    } else {
      context.alertBox("error", "you have not login ");
      return false
    }
  } catch (err) {
    console.error("Error submitting review:", err);
    context.alertBox("error", "Failed to submit review");
  }
};


  return (
   <>
   <div className="w-full lg:w-[80%] shadow-md !p-5 rounded-md text-[#000000d5]   ">
       
   <div className="w-full ">
     <h2 className='text-[18px] font-[600]  '>Customer questions & answers</h2>
     {
      data?.length !==0 && 
        
           <div className="reviewScroll w-full max-h-[300px] overflow-y-scroll overflow-x-hidden !mt-4 ">
            { 
            data?.map((item,ind)=>{
              return(
 <div className="review !mb-5 !pt-5 w-full flex justify-between items-center" key={ind}>
         <div className="info w-[60%] flex items-center  gap-5 ">
       <div className="img w-[80px] h-[80px] overflow-hidden rounded-full object-cover   ">
       
       {
              item?.images !== 0 ? 
                <img src={item?.images}
                 alt=" review img "
                 className='w-[50px] rounded-full h-[50px] lg:w-[79px] lg:h-[79px]  object-cover ' />
               
                :
                <img 
                src={"/userAvatar.jpg"}
                alt="image profile " />
              }
          
       </div>
       <div className="w-[80%]">
       <h4 className=' text-[13px] lg:text-[16px] font-[600] ' >{item?.name}</h4>
       <h5 className='font-[550] !text-[11px] lg:text-[13px] ' >{item?.createdAt.split("T")[0]}</h5>
       <p className='!mt-1 !text-[15px]  '>{item?.review} </p>
       </div>
         </div>
           <Rating   name="size-small" readOnly defaultValue={item?.rating} 
           onChange={(e, newValue)=>({
            ...review,
            rating: e.target.value,
           })}
           size="8" />
   
       </div>
              )
            })
          }
      
   
    
   </div>
        

     
     }
    
   <br />
   
      <div className="reviewForm">
       <h2 className='text-[18px] font-[600]'>Add Review</h2>
   <form  onSubmit={handleSubmit}  className='w-full !mt-5'>
      <TextField
             id="outlined-multiline-flexible"
             label="Write a review"
             multiline
             rows={4}
             name='review'
             onChange={onChangeInput}
             value={review.review}
             className='w-full !mb-5'
           />
            {/* <Rating name="size-small"  defaultValue={3} size="" /> */}
            <Rating
            name="rating"
            value={review.rating}
            onChange={handleRatingChange}
            defaultValue={3}
          />
    <div className="flex items-center !mt-5">
   <Button type='submit' className='btn-org2 transition'>Submit Review</Button>
   </div>    
   </form>
     
       </div> 
   </div>
   </div>
   </>
  )
}

export default Review