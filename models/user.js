// 


import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        email : {
            type : String,
            required : true,
            unique : true
        },
        firstName : {
            type : String,
            required : true,
        },
        lastName : {
            type : String,
            required : true
        },
        password : {
            type : String,
            required : true
        },
        role : {
            type : String,
            required : true,
            default : "user",
        },
        isBlock : {
            type : Boolean,
            default : false
        },
        isEmailVerified : {
            type : Boolean,
            default : false
        },
        image : { // Changed to lowercase 'i' for consistency
            type : String,
            default : "https://placehold.co/400" // Use a real placeholder URL
        },
    },
    { timestamps: true } // <--- Added this
)

const User = mongoose.model("User", userSchema)
export default User
