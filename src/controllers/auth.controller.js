import { token } from "morgan"
import userModel from "../Model/user.model.js"
import bcrypt from "bcryptjs"
import jwt, { decode } from "jsonwebtoken"
import config from "../config/config.js"
import sessionModel from "../Model/session.model.js"


export async function register(req,res) {

    const {username,email,password}= req.body

    const isUserExists = await userModel.findOne ({
        $or: [
            {username},
            {email}
        ]
    })

    if(isUserExists) {
        return res.status(409).json({
            message: "user already exists"
        })
    }

    const hashedPw = await bcrypt.hash(password,10)

    const user = await userModel.create({
        username,
        email,
        password:hashedPw
    })
    
    const refreshToken = jwt.sign(
        {id: user._id},
        config.JWT_SECRET ,
        {expiresIn : "7d"})

    const refreshTokenHash = await bcrypt.hash(refreshToken,10)

    const session = await sessionModel.create({
        user: user._id,
        refreshTokenHash,
        ip: req.ip,
        userAgent: req.headers["user-agent"]
    })

    const accessToken = jwt.sign(
        {
            id: user._id,
            sessionId: session._id
        },
        config.JWT_SECRET ,
        {expiresIn : "15m"})






    res.cookie("refreshToken",refreshToken, {
        httpOnly: true,
        secure: true,
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000
    })    

    res.status(201).json({
        message: "User created successfully",
        user : {
            username : user.username,
            email : user.email
        },
        accessToken
    })

}


export async function getMe(req,res) {

    const token = req.headers.authorization?.split(" ") [1];

    if (!token) {
        return res.status(404).json({
            message: "token not found!!"
        })
    }

    const decoded = await jwt.verify(token, config.JWT_SECRET)

    const user = await userModel.findById(decoded._id)

    console.log(decoded)
    if (user) {
    return res.status(200).json({
            message: "token found!", 
            user : {
            username : user.username        }
        })
    }

}


export async function refreshToken(req, res) {
    try {
        const refreshToken = req.cookies.refreshToken;

        if (!refreshToken) {
            return res.status(401).json({
                message: "Unauthorized, no refresh token found!"
            });
        }

        const decoded = jwt.verify(
            refreshToken,
            config.JWT_SECRET
        );

        const refreshTokenHash = await bcrypt.hash(refreshToken, 10)

        const session = await sessionModel.findOne({
        refreshTokenHash,
        revoked : false 
        })

        if (!session) {
        return res.status(404).json({
            message: "Invalid refresh Token!"
            })
        }

        const user = await userModel.findById(decoded.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }


        const accessToken = jwt.sign(
            { id: user._id },
            config.JWT_SECRET,
            { expiresIn: "15m" }
        );

        const newRefreshToken = jwt.sign(
            { id: user._id },
            config.JWT_SECRET,
            { expiresIn: "7d" }
        );

        const newRefreshTokenHash = await bcrypt.hash(newRefreshToken, 10) 

        session.refreshTokenHash = newRefreshTokenHash
        await session.save();

        res.cookie("refreshToken",refreshToken, {
        httpOnly: true,
        secure: true,
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000
        })

        return res.status(200).json({
            message: "Access token refreshed successfully",
            accessToken
        });

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired refresh token"
        });
    }
}


export async function logOut(req,res) {

    const refreshToken = req.cookies.refreshToken

    if(!refreshToken) {
        return res.status(404).json({
            message: "No refresh Token"
        })
    }

    const refreshTokenHash = await bcrypt.hash(refreshToken, 10)

    const session = await sessionModel.findOne({
        refreshTokenHash,
        revoked : false 
    })

    if (!session) {
        return res.status(404).json({
            message: "Invalid refresh Token!"
        })
    }

    session.revoked = true,
    await session.save()

    res.clearCookie("refrehToken")

    res.status(201).json({
        message: " Logout successful!"
    })

}