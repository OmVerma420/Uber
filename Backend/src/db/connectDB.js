import mongoose from 'mongoose'
import { DB_NAME } from '../constant.js'

export const connectDB = async() => {
    try {
        await mongoose.connect(`${process.env.MONGODB_URL}/${DB_NAME}`)
        console.log('MongoDB connected successfully')
    } catch (error) {
        console.log('MongoDB connection error:', error)
        process.exit(1) // Exit the process with an error code
    }
}