import mongoose from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const userschema = new mongoose.Schema({
    fullname: {
        firstname: {
            type: String,
            required: true,
            minlength: [2, 'First name must be at least 2 characters long']
        },
        lastname: {
            type: String,
            required: true,
            minlength: [2, 'Last name must be at least 2 characters long']
        }
    },
    email: {
        type: String,
        unique: true,
        required: true,
        minlength: [5, 'Email must be at least 5 characters long'],
    },
    password: {
        type: String,
        required: true,
        select: false,
    },
    socketId: {
        type: String,
    }

})

userschema.methods.generateAuthToken = function() {
    const token = jwt.sign({_id: this._id} ,
        process.env.JWT_SECRET_KEY,
        {expiresIn: '24h'})
        
    return token
}

userschema.methods.comparePassword = async function(password) {
    return await bcrypt.compare(password , this.password)
}

userschema.statics.hashpassword = async function(password) {
    return await bcrypt.hash(password , 10)
}

export const User = mongoose.model('User' , userschema)