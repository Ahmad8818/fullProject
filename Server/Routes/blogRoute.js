import { Router} from "express";
import upload from "../MiddleWare/multer.js";
import auth from "../MiddleWare/auth.js";
import { createBlog, deleteBlog, getAllBlog, getSingleBlog, removeImageFromCloudnairy, updateBlog, uploadBlogImages } from "../Controllers/blogController.js";
const blogRouter =Router()
blogRouter.post('/createBlog',auth, createBlog )
blogRouter.post('/uploadBlogImages',auth,upload.array('images'),uploadBlogImages)
blogRouter.get('/', getAllBlog  )
blogRouter.get('/:id', getSingleBlog )//category Count By id 
blogRouter.delete('/deleteImage',auth,removeImageFromCloudnairy)
blogRouter.delete('/:id',auth,deleteBlog)
blogRouter.put('/:id',auth,updateBlog)

export default blogRouter




 