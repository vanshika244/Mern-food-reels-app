const express=require('express');
const cookieParser=require('cookie-parser');
const authRoutes=require('./routes/auth.routes');
const foodRoutes=require('./routes/food.routes');
const foodpartnerRoutes=require('./routes/food-partner');
const cors = require('cors');

const app=express();

app.use(cors({
    origin: 'http://localhost:5173', // Replace with your frontend URL
    credentials: true, // Allow cookies to be sent
}));

app.use(express.json());
app.use(cookieParser());


// Middleware to parse JSON bodies
app.get('/', (req, res) => {
    res.send('OK');
});

app.use('/api', authRoutes);
app.use('/api', foodRoutes);
app.use('/api/foodpartner', foodpartnerRoutes);








module.exports=app;