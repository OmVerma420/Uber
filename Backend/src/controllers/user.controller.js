import { User } from "../models/user.model.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { validationResult } from "express-validator";
import { ApiResponse } from "../utils/ApiResponse.js";
import BlacklistToken from "../models/blacklistToken.js";

export const registerUser = asyncHandler(async (req , res) => {

    const error = validationResult(req);
    if(!error.isEmpty()) {
        throw new ApiError(400 , error.array())
    }
     
    const {fullname, email , password} = req.body;

    if(!fullname || !email || !password) {
        throw new ApiError(400 , 'All fields are required')
    }

    const existingUser = await User.findOne({email})
    if(existingUser) {
        throw new ApiError(400 , 'User already exists')
    }

    const user = await User.create({
        fullname: {
            firstname: fullname.firstname,
            lastname: fullname.lastname
        },
        email,
        password: await User.hashpassword(password)
    })

    const token = user.generateAuthToken();

    return res.status(201).json(
        new ApiResponse(201 , {user , token} , "User registered  successfully")
    )
})

export const loginUser = asyncHandler(async (req , res) => {
    const error = validationResult(req);
    if(!error.isEmpty()) {
        throw new ApiError(400 , error.array())
    }  
    
    const {email ,  password} = req.body;
    if(!email || !password) {
        throw new ApiError(400 , 'All fields are required')
    }

    const user = await User.findOne({email}).select('+password')
    if(!user) {
        throw new ApiError(401 , 'Invalid email or password')
    }   

    const isMatch = await user.comparePassword(password)
    if(!isMatch) {
        throw new ApiError(401 , 'Invalid email or password')
    }

    const token = user.generateAuthToken();

    return res
    .status(200)
    .json(new ApiResponse(200 , {user , token} , "User logged in successfully"))

})

export const getUserProfile = asyncHandler(async (req , res) => {
    const user = req.user;
    if(!user) {
        throw new ApiError(404 , 'User not found')
    }
    return res.status(200).json(
        new ApiResponse(200 , user , "User profile fetched successfully")
    )

})

export const logoutUser = asyncHandler(async (req , res) => {
    const token = req.cookies.token || req.headers.authorization?.split(' ')[1];
    if(!token) {
        throw new ApiError(400 , 'Token is required')
    }

    await BlacklistToken.create({token})

    res
    .clearCookie('token')
    .status(200)
    .json(new ApiResponse(200 , null , "User logged out successfully"))

})