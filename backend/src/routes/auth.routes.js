const express=require('express');
const authController = require('../controllers/auth.controller');
const registerUser = authController;



const router=express.Router();

router.post('/user/register',authController.registerUser);
router.post('/user/login',authController.LoginUser);
router.post('/user/logout',authController.LogoutUser);
router.post('/foodpartner/register',authController.registerfoodpartner);
router.post('/foodpartner/login',authController.Loginfoodpartner);
router.post('/foodpartner/logout',authController.Logoutfoodpartner);


module.exports=router;    