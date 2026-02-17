const foodpartnerModel=require('../models/foodpartner.module');
const Foodmodel=require('../models/food.module');


async function getfoodpartner(req,res){
     console.log("PARAMS:", req.params);
    console.log("ID TYPE:", typeof req.params.id);
    console.log("ID VALUE:", req.params.id);
    const foodpartnerId = req.params.id;
    if (!foodpartnerId || foodpartnerId === 'undefined') {
        return res.status(400).json({ message: "Invalid or missing food partner ID" });
    }
    const foodpartnerDoc = await foodpartnerModel.findById(foodpartnerId);
    if (!foodpartnerDoc) {
        return res.status(404).json({ message: "Food partner not found" });
    }
    const food = await Foodmodel.find({ foodpartnerId: foodpartnerId });
    const foodpartner = foodpartnerDoc.toObject();
    foodpartner.food = food;
    res.status(200).json({ message: "foodpartner fetched successfully", foodpartner: foodpartner, food: food });
};

module.exports={getfoodpartner};