const mongoose = require('mongoose');

const saveSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    foodId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'food',
        required: true,
    },
},
{
    timestamps: true,
});

const Save = mongoose.model('Save', saveSchema);

module.exports = Save;