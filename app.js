import express from 'express';
import dotenv from 'dotenv/config';
import { connectDB } from './src/configs/connectDB.js';
import router from './src/routes/index.route.js';

// constants
const app = express();
const port = process.env.PORT

// middleware
app.use(express.json());
app.use(express.urlencoded());

// router 
app.use('/api', router);

// live server
app.listen(port, () => {
    console.log('server is running...');
    connectDB()
});