import mongoose from "mongoose"

const userSchema = new mongoose.Schema ({

    username : {
        type: String,
        required:[ true, "Username is required" ]
    },
    email: {
        type: String,
        required: [ true, "Email is required" ],
        unique: true
    },
    password: {
        type: String,
        required: [ true, "Password is required" ]
    },
    verfied: {
        type: Boolean,
        default: false
    }

})

const userModel = mongoose.model("user",userSchema)

export default  userModel