const Foodmodel = require('../models/food.module');
const Like = require('../models/likes.module');
const Save = require('../models/save.module');
const uploadService = require('../services/storage.service');
const{v4:uuid}=require ("uuid");//to generate unique file names


async function addFood(req, res) {

    console.log(req.foodpartner);

    console.log(req.body);
    console.log(req.file);

    const fileuploadResponse = await uploadService.uploadImage(req.file.buffer,uuid());
   const newFood = await Foodmodel.create({
         fullname: req.body.name,
         video: fileuploadResponse.url,
         details: req.body.details,
            foodpartnerId: req.foodpartner._id
   });


    res.status(201).json({ message: 'Food added successfully', food: newFood });

}

async function getfood(req,res){
    const food=await Foodmodel.find({}).populate('foodpartnerId', 'name email');
    res.status(200).json({message:"all food fetched successfully",food:food});
};

async function likeFood(req,res){
    const {foodId}=req.body;
    const userId=req.user;
    //check if the user has already liked the food
    const existingLike=await Like.findOne({userId:userId,foodId:foodId});
    if(existingLike){
          await Like.deleteOne({userId:userId,foodId:foodId});
          const updatedFood = await Foodmodel.findByIdAndUpdate(foodId, { $inc:{likes:-1} }, { new: true });
        return res.status(200).json({message:"like removed", food: updatedFood});
    }
    const newLike=await Like.create({userId:userId,foodId:foodId});

    const updatedFood = await Foodmodel.findByIdAndUpdate(foodId,{
        $inc:{likes:1}
    }, { new: true });
    res.status(201).json({message:"food liked successfully",food:updatedFood});
}

async function saveFood(req,res){
    const {foodId}=req.body;
    const userId=req.user;
    //check if the user has already saved the food
    const existingSave=await Save.findOne({userId:userId,foodId:foodId});
    if(existingSave){
            await Save.deleteOne({userId:userId,foodId:foodId});
        return res.status(400).json({message:"you have already saved this food"});
    }
    const newSave=await Save.create({userId:userId,foodId:foodId});

    res.status(201).json({message:"food saved successfully",save:newSave});
}

async function getlikes(req,res){
    const foodId=req.params.id;
    const likes=await Like.find({foodId:foodId});
    res.status(200).json({message:"likes fetched successfully",likes:likes});
}
    

module.exports ={ addFood,
    getfood,
    likeFood,
    saveFood,
    getlikes
 };