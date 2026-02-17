const mongoose = require('mongoose');

const foodpartnerSchema = new mongoose.Schema({
   

    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    contactname: {
        type: String,
        required: true,
    },
    contactnumber: {
        type: String,
        required: true,
    },
    address: {
        type: String,
        required: true,
    },
});

const foodpartner = mongoose.model('foodpartner', foodpartnerSchema);

module.exports = foodpartner;

