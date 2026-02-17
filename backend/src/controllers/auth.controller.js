const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/user.module');
const Foodpartner = require('../models/foodpartner.module');



 async function registerUser(req, res){
    if (!req.body) {
  return res.status(400).json({ message: 'Request body is missing' });
}

const { fullname, email, password } = req.body;

if (!fullname || !email || !password) {
  return res.status(400).json({ message: 'All fields are required' });
}


    const existingUser = await User.findOne({ email });
    if (existingUser) {
        return res.status(400).json({ message: 'User already exists' });
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
        fullname,
        email,
        password: hashedPassword,
    });

    await newUser.save();



    const token=jwt.sign({
        id:newUser._id,
    },process.env.JWT_SECRET);

    res.cookie('token',token, { httpOnly: false, sameSite: 'Lax', maxAge: 24 * 60 * 60 * 1000 })

    

    res.status(201).json({ message: 'User registered successfully',
        user: {
            id: newUser._id,
            fullname: newUser.fullname,
            email: newUser.email,
        }

     });


};

async function LoginUser(req,res){
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
        return res.status(401).json({ message: 'Invalid email or password' });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = jwt.sign({ id: user._id },process.env.JWT_SECRET );

    res.cookie('token', token, { httpOnly: false, sameSite: 'Lax', maxAge: 24 * 60 * 60 * 1000 });

    res.status(200).json({ message: 'Login successful',
        user: {
            id: user._id,
            fullname: user.fullname,
            email: user.email,
        }
    });
}

async function LogoutUser(req,res){
    res.clearCookie('token');
    res.status(200).json({ message: 'Logout successful' });
}

async function registerfoodpartner(req, res){
    if (!req.body) {
  return res.status(400).json({ message: 'Request body is missing' });
}
const {  email, password ,contactname,contactnumber,address} = req.body;

if (!contactname || !contactnumber || !email || !password) {
  return res.status(400).json({ message: 'All fields are required' });
}
    const existingfoodpartner = await Foodpartner.findOne({ email });
    if (existingfoodpartner) {
        return res.status(400).json({ message: 'foodpartner already exists' });
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    const newfoodpartner = new Foodpartner({
       
        email,
        password: hashedPassword,
        contactname,
        contactnumber,
        address,
    });

    await newfoodpartner.save();

    const token=jwt.sign({
        foodpartnerId:newfoodpartner._id,
    },process.env.JWT_SECRET);//generate secret key from secret key generator
    res.cookie('token',token)

    res.status(201).json({ message: 'foodpartner registered successfully',
        foodpartner: {
            id: newfoodpartner._id,
           
            email: newfoodpartner.email,
            contactname: newfoodpartner.contactname,
            contactnumber: newfoodpartner.contactnumber,
            address: newfoodpartner.address,
        }

     });


};

async function Loginfoodpartner(req,res){
    const { email, password } = req.body;

    const foodpartner = await Foodpartner.findOne({ email });
    if (!foodpartner) {
        return res.status(401).json({ message: 'Invalid email or password' });
    }

    const isPasswordValid = await bcrypt.compare(password, foodpartner.password);
    if (!isPasswordValid) {
        return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = jwt.sign({ foodpartnerId: foodpartner._id },process.env.JWT_SECRET );

    res.cookie('token', token);

    res.status(200).json({ message: 'Login successful',
        foodpartner: {
            id: foodpartner._id,
            contactname: foodpartner.contactname,
            email: foodpartner.email,
        }
    });
}

async function Logoutfoodpartner(req,res){
    res.clearCookie('token');
    res.status(200).json({ message: 'Logout successful' });
}







module.exports = {registerUser,
    LoginUser,
    LogoutUser,
    registerfoodpartner,
    Loginfoodpartner,
    Logoutfoodpartner};

    

