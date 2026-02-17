const mongoose=require('mongoose');
const Foodmodel=require('../models/food.module');
const foodpartnerModel=require('../models/foodpartner.module');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const userModel=require('../models/user.module');


async function addFood(req,res,next){
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({ message: 'Unauthorized' });
    }
    let decoded;
    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET);
        const foodpartner = await foodpartnerModel.findById(decoded.foodpartnerId);
        req.foodpartner = foodpartner;
        next();
    } catch (err) {
        return res.status(401).json({ message: 'Unauthorized' });
    }

};

async function authUserMiddleware(req, res, next) {

    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({
            message: "Please login first"
        })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        const user = await userModel.findById(decoded.id);

        req.user = user._id

        next()

    } catch (err) {

        return res.status(401).json({
            message: "Invalid token"
        })

    }

}

module.exports={addFood,
    authUserMiddleware
};