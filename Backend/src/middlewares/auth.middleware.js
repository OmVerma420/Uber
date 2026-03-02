import { User } from "../models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import BlacklistToken from "../models/blacklistToken.js";



export const authUser = asyncHandler(async (req , res , next) => {
    try {
        const token = req.cookies.token || req.header('Authorization')?.split(' ')[1];
    
        if(!token) {
            throw new ApiError(401 , 'Access denied. No token provided')
        }

        const blacklistedToken = await BlacklistToken.findOne({token})
        if(blacklistedToken) {
            throw new ApiError(401 , 'Token has been blacklisted. Please log in again')
        }

        const decodedToken = jwt.verify(token , process.env.JWT_SECRET_KEY)

        const user = await User.findById(decodedToken._id)

        if(!user) {
            throw new ApiError(401 , 'User not found')
        }

        req.user = user;
        next();
    
    } catch (error) {
        console.error("JWT verification error:", error.message)
        throw new ApiError(401 , error?.message || "Unauthorized request")
    }

})