import cartProductModel from "../Models/cartProductModel.js";
import userModel from "../Models/userModel.js"

export const addToCartItemController = async (req,res) => {
    try {
        const userId = req.userId;
        const {productId, quantity,images, productTitle,
             rating, price, oldPrice, subTotal, countInStock,
             discount, size, ram, weight, brand

            
            } = req.body
if(!productId){
    return res.status(400).json({
        message:"provide Product id ",
        error:true
    })
}
const checkItemCart = await cartProductModel.findOne({
    userId:userId,
    productId:productId
})
if(checkItemCart){
    return res.status(400).json({
        message:"item already in the cart ",
        error:true
    })
}
const cartItem = new cartProductModel({
    quantity:quantity,
    userId:userId,
    productId:productId,
    productTitle:productTitle,
    images:images,
    rating:rating,
    subTotal:subTotal,
    price:price,
    oldPrice:oldPrice,
    countInStock:countInStock,
    brand:brand,
    size:size,
    weight:weight,
    ram:ram,
    discount:discount,



})
const save = await cartItem.save();
const updateCartUser = await userModel.updateOne({_id : userId},{
    $push:{
        shopping_cart : productId
    }
})
 return res.status(200).json({
        message:"item add Successfully  ",
        error:false,
        data:save
    })

    } catch (error) {
        console.error('addtoCart not find:', error);
return res.status(500).json({
message: error.message || 'An unexpected error occurred during addtoCartitemController   .',
error: true,
success: false,
});
    }
}
export const getCartItemController = async (req,res) => {
    try {
        const userId = req.userId;
        const cartItem = await cartProductModel.find({
            userId:userId,
            
        })     
        return res.status(200).json({
        message:"item get Successfully  ",
        error:false,
        success:true,
        data:cartItem
    }) 
    } catch (error) {
       console.error('togetCart not find:', error);
return res.status(500).json({
message: error.message || 'An unexpected error occurred during gettoCartitemController   .',
error: true,
success: false,
});  
    }
}
// export const updateCartItemQtyController = async (req,res) => {
//     try {
//       const userId = req.userId;
//       const { _id, quantity ,subTotal,size,ram,weight} = req.body
// if(!_id || !quantity){
//     return res.status(400).json({
//         message:"provid qty & id ",
//         error:true
//     })
// }
// const updateCartItem = await cartProductModel.updateOne({
//     _id : _id,
//     userId:userId,
// },{
// quantity:quantity,
// subTotal:subTotal,
// size:size,
// weight:weight,
// ram:ram,
// },{
//     new:true
// }
// )
//  return res.status(200).json({
//         message:"item update Successfully  ",
//         error:false,
//         update:updateCartItem
//     })

//     } catch (error) {
//           console.error('updateQtyCart not find:', error);
// return res.status(500).json({
// message: error.message || 'An unexpected error occurred during updateCartItemQtyController   .',
// error: true,
// success: false,
// });
//     }
// }
export const updateCartItemQtyController = async (req, res) => {
  try {
    const userId = req.userId;
    const { _id, quantity, subTotal, size, weight, ram } = req.body;

    if (!_id) {
      return res.status(400).json({
        message: "Provide item _id",
        error: true
      });
    }

    //  Build dynamic update object — only include provided fields
    const updateFields = {};
    if (quantity !== undefined) updateFields.quantity = quantity;
    if (subTotal !== undefined) updateFields.subTotal = subTotal;
    if (size !== undefined) updateFields.size = size;
    if (weight !== undefined) updateFields.weight = weight;
    if (ram !== undefined) updateFields.ram = ram;

    //  Perform update
    const updatedCartItem = await cartProductModel.findOneAndUpdate(
      { _id: _id, userId: userId },
      { $set: updateFields },
      { new: true }
    );

    if (!updatedCartItem) {
      return res.status(404).json({
        message: "Cart item not found",
        error: true
      });
    }

    return res.status(200).json({
      message: "Cart item updated successfully",
      error: false,
      update: updatedCartItem
    });

  } catch (error) {
    console.error('updateCartItemQtyController error:', error);
    return res.status(500).json({
      message: error.message || 'An unexpected error occurred during updateCartItemQtyController.',
      error: true,
      success: false,
    });
  }
};

export const deleteCartItemQtyController = async (req,res) => {
try {
  const userId = req.userId ;
//   const {_id} = req.body 
  const {id} = req.params
if(!id ){
    return res.status(400).json({
        message:"provid  id ",
        error:true
    })
}
const deleteCartItem = await cartProductModel.deleteOne({_id: id, userId:userId})
if(!deleteCartItem ){
    return res.status(400).json({
        message:"the product in the cart not found ",
        error:true
    })
}
// const user = await userModel.findOne({
//     _id:userId
// })
// const cartItem = user?.shopping_cart;
// const updateUserCart = [  ...cartItem.slice(0,cartItem.indexOf(productId)),
//     ...cartItem.slice(cartItem.indexOf(productId) + 1 )
// ]
// user.shopping_cart = updateUserCart
// await user.save();
 return res.status(200).json({
        message:"item delete Successfully  ",
        error:false,
        data:deleteCartItem
    })

} catch (error) {
   console.error('togetCart not find:', error);
return res.status(500).json({
message: error.message || 'An unexpected error occurred during gettoCartitemController   .',
error: true,
success: false,
});   
}
}

export const emptyCartController = async (req,res) => {
try {
  const userId = req.params.id ;
await cartProductModel.deleteMany({userId})

 
 
 return res.status(200).json({
        message:"item delete Successfully  ",
        error:false,
        success:true
    })

} catch (error) {
   console.error('togetCart not find:', error);
return res.status(500).json({
message: error.message || 'An unexpected error occurred during gettoCartitemController   .',
error: true,
success: false,
});   
}
}

