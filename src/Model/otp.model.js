import mongoose from "mongoose";

const otpSchema = new mongoose.Schema({

    email: {
        type: String,
        required: [ true, "Email is required" ],
    },

    user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "users",
            required: true
        },

    otpHash: {
            type: String,
            required: [ true, "Email is required" ],
        },    
}, {timestamps : true})

const otpModel = mongoose.model("otp", otpSchema)

export default otpModel