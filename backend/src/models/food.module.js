const mongoose = require('mongoose');

const foodSchema = new mongoose.Schema({
    fullname: {
        type: String,
        required: true,
    },
    video: {
        type: String,
        required: true,
        
    },
    details: {
        type: String,
        required: true,
    },
    foodpartnerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'foodpartner',
        
    },
    likes: {
        type: Number,
        default: 0,
    },
});

const Foodmodel = mongoose.model('food', foodSchema);

module.exports = Foodmodel;