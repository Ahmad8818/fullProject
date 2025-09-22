import { Router} from "express";
import upload from "../MiddleWare/multer.js";
import auth from "../MiddleWare/auth.js";
import { addToMyList, deleteToMyList, getToMyList } from "../Controllers/myListController.js";
const myListRouter =Router()
myListRouter.post('/addList',auth, addToMyList )
myListRouter.delete('/:id',auth, deleteToMyList )
myListRouter.get('/get',auth, getToMyList )




export default myListRouter 
