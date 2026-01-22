const mongoose = require('mongoose');
const URL = process.env.MONGO_URL;


const connectDb = async ()=>{
    try{

    await mongoose.connect(URL);
    console.log("mongonDb connected successfully");

    }catch(err){
        console.log("error", err)
    }
        


}
module.exports = connectDb