import mongoose  from "mongoose"
import config from "./config.js"



async function connectDb() {
    try {
        await mongoose.connect(config.MONGODB_URL)
        console.log("Connected to db!!")
    }
    catch (e) {
        console.log(e)
    }
} 



export default connectDb;