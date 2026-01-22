let express = require('express');
const app = express();
const PORT = 8080;
const mongoose = require('mongoose');
const authRoute = require('./route/router');
const connectDb = require('./conns/conn.js');
const cors = require('cors');
require('dotenv').config();

app.use(cors());//allow frontend to backened
app.use(express.json());//read json data
app.use(express.urlencoded({extended : true}));// read html from data
//impo to show img
app.use('/uploads', express.static('uploads'));

app.use('/', authRoute);





connectDb().then((res)=>{
    app.listen(PORT, ()=>{console.log(`Server running on ${PORT}`)});
});
