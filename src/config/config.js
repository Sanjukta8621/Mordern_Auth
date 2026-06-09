import dotenv from "dotenv"

dotenv.config()

if(!process.env.MONGODB_URL) {
    throw new Error ("Mongo URL not defined in your repo !")     
}

if(!process.env.JWT_SECRET) {
    throw new Error ("JWT secret not defined in your repo !")     
}

const config  = {
    MONGODB_URL : process.env.MONGODB_URL  ,
    JWT_SECRET : process.env.JWT_SECRET
}

export default config;