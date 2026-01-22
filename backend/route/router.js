const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const user = require('../models/model.js');
const authenticate = require('../middleware/auth');
// const { v4: uuid } = require('uuid');
const multer = require('multer');
const upload = require('../middleware/multer.js')


require('dotenv').config();
const key = process.env.secret_key
console.log(key)

router.get('/', (req,res)=>{
    res.send("hi");
});
router.post('/signup', async (req,res)=>{
    try{

        const {fullName, email , password} = req.body;
        const existUser  =  await user.findOne({email});
        if(existUser) return res.json({msg : "Email already exists. Try to login"});

        const hashPassword = await bcrypt.hash(password, 10);
        const newUser = new user({fullName, email, password : hashPassword});
        await newUser.save();
        res.json({msg : "Registered succesfully!"})
    }catch(err){
        console.log(err)
    }


});


router.post('/login', async (req, res) => {
  try {
      const { email, password } = req.body;

      const existUser = await user.findOne({ email });
      console.log("existUser:", existUser);

      if (!existUser) {
          return res.status(404).json({ msg: "User not found" });
      } 

      if (!existUser.password) {
          return res.status(500).json({ msg: "Password missing in DB" });
      }

      const isMatch = await bcrypt.compare(password, existUser.password);

      if (!isMatch) {
          return res.status(401).json({ msg: "Incorrect password" });
      }


      const payload = {userId : existUser._id, email :  existUser.email }
      const token  = jwt.sign(payload,key, {expiresIn : '7d'});
      console.log(token);
      
      return res.status(200).json({ msg: "Login Successful!" , token : token ,
        fullName : existUser.fullName

      });

  } catch (err) {
      console.error("Login Error:", err);
      return res.status(500).json({ msg: "Server Error" });
  }
});

router.post('/blogs' ,authenticate , upload.single('image') ,async(req,res)=>{//authentication
    try{
        const {title, content} = req.body
        // console.log(req.body);
        console.log("req.body:", req.body);
        console.log("req.file:", req.file);

        const existUser = await  user.findById(req.user.userId);
        if(!existUser) return res.json({msg : "user not found!"});
         
        //create new blog
        const newBlog = {
            title,
            content,
            image : req.file? req.file.filename : null
        }
        existUser.blogs.push(newBlog);
        await existUser.save();
      
        // ✅ Return the new blog _id
        const savedBlog = existUser.blogs[existUser.blogs.length - 1];

        res.status(200).json({msg : "blog submitted successfully!" , blogId : savedBlog._id})

    }catch(err){
        console.log(err);
        res.status(500).json({msg : "Server error!"})

    }
});

router.get('/allblogs',async (req,res)=>{
 
    try{
        const userDetails = await user.find({},"fullName email blogs");
        const allblogs = [];

        userDetails.forEach((u)=> u.blogs.forEach((blog)=>
    
            allblogs.push({//make obj
                 _id : blog._id,
               fullName :  u.fullName,
               email :  u.email,
               title : blog.title,
               content:  blog.content,
               image :  blog.image
           })
                
        ))

        console.log(allblogs)
    
        res.status(200).json(allblogs)

    }catch(err){
        console.log(err)
        res.status(500).json({msg : "server error"})
    }


})

//Delete blogs
router.delete('/allblogs/:id',  authenticate,async (req,res)=>{
    try{

        const {id}  = req.params;
    
        console.log(id);
        const existUser = await user.findById(req.user.userId);//set userId in JWT
        if(!existUser) return res.status(400).json({msg : "User not found"});

    
    
        existUser.blogs = existUser.blogs.filter((blog)=> blog._id.toString() !== id);
         await existUser.save();
         res.status(200).json({msg : "Blog Deleted Successfully"});
    }catch(err){
        console.log(err);
        res.status(500).json({msg : "Server Error"})
    }

});

//EDIT

router.put('/allblogs/:id',upload.single('image') ,authenticate , async (req,res)=>{
    try{
        
        const {id} = req.params;
        const {title, content} = req.body;
    
        const existUser = await user.findById(req.user.userId);
        if(!existUser) return res.status(404).json({msg : "User not found!"});
    
        const blog = existUser.blogs.id(id)
        if(!blog) return res.status(404).json({msg : "blog not found!"});
        
        blog.title = title;
        blog.content = content;
         
        //image
        if (req.file) {
        blog.image = req.file.filename;
      }
        await existUser.save()
        res.status(200).json({msg : "blog updated successfully!", blogId : existUser._id})
    }catch(err){

        
        console.log(err)
        res.status(400).json({msg : "Something went wrong"});
    }
})
//ViewOne

router.get('/viewOne/:id',  async (req,res)=>{
    try{
        const {id} = req.params;
        console.log(id);
        const existUser = await user.findOne({'blogs._id': id})
        if(!existUser) return res.status(400).json({msg : "User not found"});
    
        const blog = existUser.blogs.id(id);
    
        res.status(200).json({
             id : blog._id,
             title : blog.title,
             content : blog.content,
             fullName : existUser.fullName,
             email : existUser.email,
             image : blog.image
        })
    }catch(err){
        console.log(err)
        res.status(500).json({msg : "Server error"})
    }

});

module.exports = router