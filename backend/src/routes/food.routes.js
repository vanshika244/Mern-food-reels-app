const express=require('express');
const Foodcontroller=require('../controllers/food.controller');
const authMiddleware=require('../middlewares/auth.middleware');
const app=express();
const router=express.Router();
const multer = require('multer');

const upload=multer({
    storage: multer.memoryStorage()
})


router.post('/',authMiddleware.addFood,upload.single("video"),Foodcontroller.addFood);
//middleware because we need to authenticate the foodpartner before adding food
//as this route is protected

router.get('/',Foodcontroller.getfood);

router.post('/like',authMiddleware.authUserMiddleware,Foodcontroller.likeFood)

router.post('/save',authMiddleware.authUserMiddleware,Foodcontroller.saveFood)

router.get('/',Foodcontroller.getlikes)


module.exports=router;