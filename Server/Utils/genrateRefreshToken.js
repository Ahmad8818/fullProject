import userModel from "../Models/userModel.js";
import jwt from  'jsonwebtoken'
const genrateRefreshToken = async(userId)=>{
    const token = await jwt.sign(
      {id:userId},
      process.env.SECRET_KEY_REFRESH_TOKEN,
      {expiresIn :'10d'} 
    )
const updateRefreshTokenUser = await userModel.updateOne(
    {_id : userId},
    {refresh_token :token}
)
return token 
}
export default genrateRefreshToken