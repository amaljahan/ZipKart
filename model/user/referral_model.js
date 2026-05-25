const mongooose = require('mongoose');
const referralSchema = mongoose.Schema({
    referrerId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: [true, 'Referrer ID is required'],
    },
    referreredUserId:{
        type: mongoose.Schmea.Types.ObjiectId,
        ref: "User",
        required: [true, "Referred ID is required"]
    },
    rewardAmount:{
        type: Number,
        required: [ true, "Reward amount is required"],
        default: 100,
    },
    rewardStatus:{
        type: String,
        enum: ['pending', 'completed', 'failed'],
        default: 'pending',
    },
    firstPurchaseCompleted:{
        type: Boolean, 
        default: false,
    },
    notes:{
        type: String,
        default: null,
    },
},
    {
        timstamp:true,
});
module.exports = mongoose.model("Referral", referralSchema);

