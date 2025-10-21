import addressModel from '../Models/addressModel.js';
import userModel from '../Models/userModel.js'



export const addAddress = async (req,res) => {

    try {
     const  {address_line, city, state, pincode, country, mobile ,addressType, landMark} = req.body   
     const userId = req.userId
    // if(!address || !city  || !pincode || !country || !mobile || !status ){
    //    return res.status(400).json({
    //         message: ' please provide all the filed of add adress ',
    //         error: true,
    //         success: false
    //     });
    // }
    
    const address = new addressModel({
        address_line, city, state, pincode, country, mobile, landMark, userId, addressType
    })
     const saveAddress = await address.save() 
    const updateCartAddress = await userModel.updateOne({_id : userId},{
        $push:{
            adress_details: saveAddress?._id
        }
    })
      return res.status(200).json({
            message: 'address Save Successfully.',
            error: false,
            success: true,
            address: saveAddress
        });
    } catch (error) {
        console.error('Error in address controller:', error);
        return res.status(500).json({
            message: 'An internal server error occurred while user Details.',
            error: error.message,
            success: false
        });
    }
}
export const getAddress = async (req,res) => {

    try {
    const address = await addressModel.find({userId:req?.query?.userId})
    if(!address){
        return res.status(400).json({
            error:true,
            message:"address not found"
        })
    } else{
    console.log("Query userId:", req.query.userId);

        const updateUser = await userModel.updateOne({ _id: req?.query?.userId },{
            $push:{
               address:address?._id
            }
        })
    }

    return res.status(200).json({
            message: 'address found Successfully.',
            error: false,
            success: true,
            address: address
        });
    } catch (error) {
        console.error('Error in address controller:', error);
        return res.status(500).json({
            message: 'An internal server error occurred while user Details.',
            error: error.message,
            success: false
        });
    }
}
export const updateAddress = async (req,res) => {
  try {
        const  {address_line, city, state, pincode, country, mobile, addressType ,landMark} = req.body   

    const product = await addressModel.findByIdAndUpdate(
      req.params.id,
      {
       address_line:address_line,
        city:city,
        state:state,
        pincode:pincode,
        country:country, 
        mobile:mobile, 
        addressType:addressType,
        landMark:landMark,
      },
      {new: true}
    )
    if(!product){
      return res.status(400).json({
        message:"address update faied",
        error:true
      })
    }

     return res.status(200).json({
        message:"address updated",
        error:false,
        success:true,
        product:product
      })
  } catch (error) {
     console.error("Error get in update Product:", error);
    res.status(500).json({
      message: "An internal server error occurred while update Product.",
      error: error.message,
    });
  }
}

export const selectAddress = async (req,res) => {

    try {
    const userId= req.params.id
    const address = await addressModel.find({
        _id:req.params.id
    })
    if(!address){
        return res.status(400).json({
            error:true,
            message:"selectaddress not found"
        }) 
    }else{
        const updateAddress = await addressModel.findByIdAndUpdate(
            req.params.id,
        {
            selected:req?.body?.selected

        })
return res.status(200).json({
            message: 'selectaddress found Successfully.',
            error: false,
            success: true,
            Address: updateAddress
        });
    }
    
    } catch (error) {
        console.error('Error in address controller:', error);
        return res.status(500).json({
            message: 'An internal server error occurred while user Details.',
            error: error.message,
            success: false
        });
    }
}

export const deleteAddress = async (req,res) => {
try {
  const userId = req.userId ;
  const _id = req.params.id
if(!_id ){
    return res.status(400).json({
        message:"provid  id ",
        error:true
    })
}
const deleteAddressItem = await addressModel.deleteOne({_id: _id, userId:userId})
if(!deleteAddressItem ){
    return res.status(400).json({
        message:"the Address in the database not found ",
        error:true
    })
}
// const address = await addressModel.findOne({
//     _id:userId
// })
// const user = await userModel.findOne({
//     _id:userId
// })
// const cartItem = user?.shopping_cart;
// const updateUserCart = [  ...cartItem.slice(0,cartItem.indexOf(productId)),
//     ...cartItem.slice(cartItem.indexOf(productId) + 1 )
// ]
// user.shopping_cart = address
// await address.save();
 return res.status(200).json({
        message:"address remove Successfully  ",
        error:false,
        data: deleteAddressItem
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
