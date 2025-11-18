// import { Router} from "express";
// import upload from "../MiddleWare/multer.js";
// import auth from "../MiddleWare/auth.js";
// import { createBlog, deleteBlog, getAllBlog, getSingleBlog, removeImageFromCloudnairy, updateBlog, uploadBlogImages } from "../Controllers/blogController.js";
// const blogRouter =Router()
// blogRouter.post('/createBlog',auth, createBlog )
// blogRouter.post('/uploadBlogImages',auth,upload.array('images'),uploadBlogImages)
// blogRouter.get('/', getAllBlog  )
// blogRouter.get('/:id', getSingleBlog )//category Count By id 
// blogRouter.delete('/deleteImage',auth,removeImageFromCloudnairy)
// blogRouter.delete('/:id',auth,deleteBlog)
// blogRouter.put('/:id',auth,updateBlog)

// export default blogRouter




import { Router } from "express";
import upload from "../MiddleWare/multer.js";
import auth from "../MiddleWare/auth.js";
import asyncHandler from "../Utils/asyncHandler.js";
import {
  createBlog,
  deleteBlog,
  getAllBlog,
  getSingleBlog,
  removeImageFromCloudnairy,
  updateBlog,
  uploadBlogImages,
} from "../Controllers/blogController.js";

const blogRouter = Router();

blogRouter.post(
  "/createBlog",
  auth,
  asyncHandler(async (req, res) => {
    await createBlog(req, res);
  })
);

blogRouter.post(
  "/uploadBlogImages",
  auth,
  upload.array("images"),
  asyncHandler(async (req, res) => {
    await uploadBlogImages(req, res);
  })
);

blogRouter.get(
  "/",
  asyncHandler(async (req, res) => {
    await getAllBlog(req, res);
  })
);

blogRouter.get(
  "/:id",
  asyncHandler(async (req, res) => {
    await getSingleBlog(req, res);
  })
);

blogRouter.delete(
  "/deleteImage",
  auth,
  asyncHandler(async (req, res) => {
    await removeImageFromCloudnairy(req, res);
  })
);

blogRouter.delete(
  "/:id",
  auth,
  asyncHandler(async (req, res) => {
    await deleteBlog(req, res);
  })
);

blogRouter.put(
  "/:id",
  auth,
  asyncHandler(async (req, res) => {
    await updateBlog(req, res);
  })
);

export default blogRouter;
