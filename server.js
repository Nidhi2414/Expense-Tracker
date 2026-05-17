const dns = require('dns');
dns.setServers(['8.8.8.8','8.8.4.4']);
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');
const colors = require('colors');
const path = require('path');
const connectDb = require('./config/connectDb');
//config dot env file
dotenv.config();


//database call
connectDb();

//rest object
const app = express();

//middlewares
app.use(morgan("dev"));
app.use(express.json());
app.use(cors());

//routes
app.use("/api/v1/users",require("./route/userRoutes"));
app.use("/api/v1/transaction",require("./route/transactionRoutes"));

//static files
app.use(express.static(path.join(__dirname,'./client/build')));

app.get('*',function(req,res){
    res.sendFile(path.join(__dirnamr, './client/build/index.html'));
});

//port
const PORT = 8080 || process.env.PORT;

//listen server
app.listen(PORT, () => {
console.log(`server running on port ${PORT}`);
});