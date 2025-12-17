// import User from "../models/user.js";
// import bcrypt from "bcrypt"
// import jwt from "jsonwebtoken"


// export function createUser(req, res){ //creating a user

//     const hashedPassword = bcrypt.hashSync(req.body.password, 10) //hashing the password

//     const user = new User( //creating a new user
//         {
//             email : req.body.email,
//             firstName : req.body.firstName,
//             lastName : req.body.lastName,
//             password : hashedPassword
//         }
//     )

//     user.save().then( //saving the user
//         ()=>{
//             res.json(
//                 {
//                     message:"User saved successfully"
//                 }
//             )
//         }
//     ).catch( //catching the error
//         ()=>{
//             res.json(
//                 {
//                     message :"Failed to create user"
//                 }
//             )
//         }
//     )
// }

// export function loginUser(req, res){
    
//     User.findOne(
//         {
//             email : req.body.email
//         }
//     ).then(
//         (user)=>{
//             if(user == null){
//                 resstatus(404).json(
//                     {
//                         message : "User not found"
//                     }
//                 )
//             }else{
//                 const inPasswordMatching = bcrypt.compareSync(req.body.password, user.password)
//                 if(inPasswordMatching){

//                     const token = jwt.sign(
//                         {
//                             email : user.email,
//                             firstName : user.firstName,
//                             lastName : user.lastName,
//                             role : user.role,
//                             isEmailVerified : user.isEmailVerified
//                         },
//                         "jwt-secret"
//                     )

//                     res.json(
//                         {
//                             message : "Login successful",
//                             token: token,
//                             user : {
//                                 email : user.email,
//                                 firstName : user.firstName,
//                                 lastName : user.lastName,
//                                 role : user.role,
//                                 isEmailVerified : user.isEmailVerified
//                             }
//                         }
//                     )
//                 }else{
//                     res.status(401).json(
//                         {
//                             message : "Invalid password"
//                         }
//                     )
//                 }
//             }
//         }
//     )
// }

// export function isAdmin(req){

//     if(req.user == null){
//         return false
//     }else{
//         if(req.user.role != "admin"){
//             return false
//         }else{
//             return true
//         }
//     }
// }

// export function isCustomer(req){

//     if(req.user == null){
//         return false
//     }else{
//         if(req.user.role != "customer"){
//             return false
//         }else{
//             return true
//         }
//     }
// }


import User from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export async function createUser(req, res){ // Changed to async

    try {
        const password = req.body.password;
        const hashedPassword = bcrypt.hashSync(password, 10);

        const newUser = new User({
            email : req.body.email,
            firstName : req.body.firstName,
            lastName : req.body.lastName,
            password : hashedPassword,
            role : "customer", // Default role
            image : "https://placehold.co/400" // Default image
        });

        await newUser.save(); // Await the save

        res.json({
            message: "User saved successfully"
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ // Return 500 on error
            message: "Failed to create user"
        });
    }
}

export async function loginUser(req, res){ // Changed to async

    try {
        const user = await User.findOne({ email : req.body.email });

        if(user == null){
            res.status(404).json({ // FIX: Added dot (.)
                message : "User not found"
            });
        } else {
            const isPasswordMatching = bcrypt.compareSync(req.body.password, user.password); // FIX: Typo corrected

            if(isPasswordMatching){
                const token = jwt.sign(
                    {
                        email : user.email,
                        firstName : user.firstName,
                        lastName : user.lastName,
                        role : user.role,
                        isEmailVerified : user.isEmailVerified
                    },
                    "jwt-secret" // Ideally, move this to process.env.JWT_SECRET later
                );

                res.json({
                    message : "Login successful",
                    token: token,
                    user : { // Sending back safe user info (no password)
                        email : user.email,
                        firstName : user.firstName,
                        lastName : user.lastName,
                        role : user.role,
                        isEmailVerified : user.isEmailVerified,
                        image : user.image
                    }
                });
            } else {
                res.status(401).json({
                    message : "Invalid password"
                });
            }
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message : "Login failed"
        });
    }
}

// These functions stay synchronous as they just check the request object
export function isAdmin(req){
    if(req.user == null){
        return false;
    }
    if(req.user.role != "admin"){
        return false;
    }
    return true;
}

export function isCustomer(req){
    if(req.user == null){
        return false;
    }
    if(req.user.role != "customer"){
        return false;
    }
    return true;
}