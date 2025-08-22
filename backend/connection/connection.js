const mongoose = require('mongoose');
require('dotenv').config();

// definr url connnection
// const mongoURL= 'mongodb://localhost:27017/Bookstore';
const mongoURL = process.env.MONGO_URL;



// set up mongodb connection 
mongoose.connect(mongoURL,{

})

// Get the default connection 
const db = mongoose.connection;

// Define event listner for database
db.on('connected',()=>{
    console.log('Connected to mongodb server');
});
db.on('error',(err)=>{
    console.log('MongoDB connecction error:',err);
});
db.on('disconnected',()=>{
    console.log('MongoDB disconnected')
});

module.exports = db;