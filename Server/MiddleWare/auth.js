 import jwt from 'jsonwebtoken'
// const auth  = async(req,res,next)=>{
//     try {
//        const token = req.cookies.accessToken || req?.header?.authorization?.split(" ")
//       [1] ;
//       //  if (!token){
//       //  token = req.query.token;
//       // }
//       if (!token){
//         return res.status(401).json({
//             message: "Provide Token|| you have not Login "
//         })
//       }
//       const decode = await jwt.verify(token, process.env.SECRET_KEY_ACCESS_TOKEN);
//       if(!decode){
//         return res.status(401).json({
//             message:"unautorized Access",
//             success:" false",
//             error:"true"
//         })
//       }
//       req.userId = decode.id
//        next()
//     } catch (error) {
//          console.error('middle ware auth  :', error); 
       
//     return res.status(500).json({
//       message: error.message || 'An unexpected error occurred during middleWare auth  .',
//       error: true,
//       success: false,
//     }); 
//     }
// }
// export default auth



const auth = async (req, res, next) => {
  try {
    // Check cookie first, then Authorization header
    let token = req.cookies.accessToken;

    if (!token && req.headers.authorization) {
      token = req.headers.authorization.split(" ")[1]; // "Bearer <token>"
    }

    if (!token) {
      return res.status(401).json({
        message: "Provide Token || You have not login",
        success: false,
        error: true,
      });
    }

    const decode = jwt.verify(token, process.env.SECRET_KEY_ACCESS_TOKEN);
    if (!decode) {
      return res.status(401).json({
        message: "Unauthorized Access",
        success: false,
        error: true,
      });
    }

    req.userId = decode.id;
    next();
  } catch (error) {
    console.error("Middleware auth error:", error);

    return res.status(500).json({
      message: error.message || "An unexpected error occurred in middleware auth.",
      error: true,
      success: false,
    });
  }
};

export default auth