import dotenv from "dotenv"

dotenv.config()

if(!process.env.MONGODB_URL) {
    throw new Error ("Mongo URL not defined in your repo !")     
}

if(!process.env.GOOGLE_CLIENT_ID) {
    throw new Error ("GOOGLE_CLIENT_ID not defined in your repo !")     
}

if(!process.env.GOOGLE_CLIENT_SECRET) {
    throw new Error ("GOOGLE_CLIENT_SECRET not defined in your repo !")     
}

if(!process.env.GOOGLE_REFRESH_TOKEN) {
    throw new Error ("GOOGLE_REFRESH_TOKEN not defined in your repo !")     
}

if(!process.env.GOOGLE_USER) {
    throw new Error ("GOOGLE_USER not defined in your repo !")     
}

const config  = {
    MONGODB_URL : process.env.MONGODB_URL  ,
    JWT_SECRET : process.env.JWT_SECRET ,
    GOOGLE_CLIENT_ID : process.env.GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET : process.env.GOOGLE_CLIENT_SECRET,
    GOOGLE_REFRESH_TOKEN: process.env.GOOGLE_REFRESH_TOKEN,
    GOOGLE_USER: process.env.GOOGLE_USER
}

export default config;