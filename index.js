// import express, { text } from "express"; //importing express
// import mongoose from "mongoose"; //importing mongoose
// import userRouter from "./routes/userRouter.js";  //importing user router
// import Jwt from "jsonwebtoken" 
// import productRouter from "./routes/productRouter.js"
// import cors from "cors"
// import dotenv from "dotenv"

// dotenv.config();

// const app = express() //creating an express app

// app.use(cors())
// app.use(express.json()) //using express json
// app.use(                                                   //using middleware
//     (req, res, next)=>{
//         console.log("HTTP request has been received to the middleware")

//         let token = req.header("Authorization")
//         if(token != null){
//             console.log("token received") //token received
//             token = token.replace("Bearer ", "") //removing the bearer
//             console.log(token)  //printing the token
//             Jwt.verify(token, "jwt-secret", 
//                 (error, decoded)=>{
//                     if(decoded == null){
//                         res.json({
//                         message : "Token is invalid"
//                         })
//                         return
//                     }else{
//                         console.log("Token is valid")
//                         console.log(decoded)
//                         req.user = decoded
//                     }
//                 })
//         }else{
//             console.log("No token received") //no token received
//         }
//         next()
//     }

// )

// const connectionString = process.env.MONGO_URI; //connection string

// mongoose.connect(connectionString).then( //connecting to the database
//     ()=>{
//         console.log("Database connected successfully") //database connected
//     }
// ).catch(
//     ()=>{
//         console.log("Database connection failed") //database connection failed
//     }
// )


// app.use("api/users", userRouter) //using the user router
// app.use("api/products", productRouter) //using the product router

// app.get("/", //get request
//     (req, res)=>{

//         console.log(req.body) //printing the request body

//         console.log("Get Request received")
        
//     }
// )

// app.post("/", //post request
//     (req, res)=>{

//         console.log("Post Request received")
        
//     }
// )

// app.listen(5000,  //listening to the port
//     (req, res)=> { //callback
//         console.log("Server is started") //server started
//     }
// )





import express from "express";
import mongoose from "mongoose";
import userRouter from "./routes/userRouter.js";
import jwt from "jsonwebtoken"; // Standardized import name to lowercase
import productRouter from "./routes/productRouter.js";
import cors from "cors";
import dotenv from "dotenv";
import orderRouter from "./routes/orderRouter.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// --- NEW AUTHENTICATION MIDDLEWARE ---
// This replaces the old middleware. It checks for a token on every request.
export function verifyToken(req, res, next) {
    const token = req.header("Authorization");

    if (!token) {
        // No token provided, user is treated as a guest
        req.user = null;
        next();
        return;
    }

    try {
        const cleanToken = token.replace("Bearer ", "");
        const decoded = jwt.verify(cleanToken, "jwt-secret");
        req.user = decoded; // Success: Token is valid, user data attached
        next();
    } catch (error) {
        // Token is invalid or expired, user is treated as a guest
        req.user = null;
        next();
    }
}

// Apply the middleware to the app
app.use(verifyToken);
// -------------------------------------

const connectionString = process.env.MONGO_URI;

mongoose.connect(connectionString).then(
    ()=>{
        console.log("Database connected successfully");
    }
).catch(
    ()=>{
        console.log("Database connection failed");
    }
);

// --- CRITICAL FIX: Added leading '/' to routes ---
// Before: "api/users" (This won't work)
// After: "/api/users"
app.use("/api/users", userRouter); 
app.use("/api/products", productRouter);
app.use("/api/orders", orderRouter);

app.get("/", (req, res)=>{
    console.log("Get Request received");
    res.json({ message: "Server is running" }); // Added response so browser doesn't hang
});

app.listen(5000, (req, res)=> {
    console.log("Server is started on port 5000");
});