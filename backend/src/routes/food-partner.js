const express=require('express');
const app=express();
const foodpartnerController=require('../controllers/food-partner.controller');
const authMiddleware=require('../middlewares/auth.middleware');
const router=express.Router();

router.get('/:id',authMiddleware.authUserMiddleware,foodpartnerController.getfoodpartner);

module.exports=router;