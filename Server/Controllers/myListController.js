import myListModel from "../Models/myListModel.js";

export const addToMyList = async (req,res) => {
   try {
    const userId = req.userId;
    const {productId, productTitle, images, rating, price, oldPrice, brand, discount } = req.body
const item = await myListModel.findOne({
    userId:userId,
    productId:productId
})
if(item){
    return res.status(400).json({
        message:"item already in my list",
        error:true
    })
}
const myList = new myListModel({
   productId :productId,
   productTitle :productTitle,
   images:images,
   rating:rating,
   price:price,
   oldPrice:oldPrice,
   brand:brand,
   discount:discount,
   userId:userId
})
const save = await myList.save()
return res.status(200).json({
        message:"the product save in my list",
        error:false,
        success:true,
        myList:myList,

    })

   } catch (error) {
     console.error('myList Controller not add:', error);
return res.status(500).json({
message: error.message || 'An unexpected error occurred during Add MY List    .',
error: true,
success: false,
});
   } 
}
export const deleteToMyList = async (req,res) => {
    try {
       const myListItem = await myListModel.findById(req.params.id)
       if(!myListItem){
        return res.status(400).json({
            message:"my List id not found",
            error:true
        })
       } 
         const deletedItem = await myListModel.findByIdAndDelete(req.params.id);
// const deletedItem = await myListItem.findByIdAndDelete(req.params.id);
if(!deletedItem){
        return res.status(400).json({
            message:"my item is not deleted",
            error:true
        })
       } 
 return res.status(200).json({
            message:"my item is renove from myList",
            error:false,
            success:true
        })

    } catch (error) {
        console.error('myList Controller not add:', error);
return res.status(500).json({
message: error.message || 'An unexpected error occurred during Add MY List    .',
error: true,
success: false,
}); 
    }
}
export const getToMyList = async (req,res) => {
    try {
      const userId = req.userId;
        const myListItem = await myListModel.find({
            userId:userId
        })
return res.status(200).json({
    message:"get my List item",
    success:true,
    data:myListItem
})

    } catch (error) {
        console.error('getmyList Controller not add:', error);
return res.status(500).json({
message: error.message || 'An unexpected error occurred during get MY List    .',
error: true,
success: false,
});  
    }
}