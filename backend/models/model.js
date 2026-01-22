const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
    fullName : {
        type : String,
        required : true
    },
    email : {
        type : String,
        required : true,
        unique : true,
    },
    password : {
        type : String,
        required : true
    },
    blogs : [
        {
         title : {
            type : String
         },
         content : {
            type : String
         } ,
         image : {
          type : String
         },
         createdAt : {
            type : Date,
            default : Date.now
         }
        }
    ]
});

module.exports = mongoose.model('User' , userSchema );