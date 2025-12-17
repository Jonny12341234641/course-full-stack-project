// import mongoose from "mongoose";

// const productSchema = new mongoose.Schema( 
//     {
//         productID : {
//             type : String,
//             required : true,
//             unique : true
//         },
//         name : {
//             type : String,
//             required : true
//         },
//         altNames : {
//             type : [String],
//             required : true
//         },
//         description : {
//             type : String,
//             required : true
//         },
//         price : {
//             type : Number,
//             required : true
//         },
//         labelledPrice : {
//             type : Number,
//             required : true
//         },
//         category :  {
//             type : String,
//             required : true
//         },
//         images: {
//         type: [String], // Array of strings to hold multiple image URLs
//         default: []
//         },
//     }
// )

// const Product = mongoose.model("Product", productSchema) //creating a model
// export default Product;


import mongoose from "mongoose";

const productSchema = new mongoose.Schema( 
    {
        productID : {
            type : String,
            required : true,
            unique : true
        },
        name : {
            type : String,
            required : true
        },
        altNames : {
            type : [String],
            required : true
        },
        images : { // <--- Added this
            type : [String],
            default : []
        },
        description : {
            type : String,
            required : true
        },
        price : {
            type : Number,
            required : true
        },
        labelledPrice : {
            type : Number,
            required : true
        },
        category :  {
            type : String,
            required : true
        },
        stock : { // <--- Added this
            type : Number,
            required : true,
            default : 0
        }
    },
    { timestamps: true } // <--- Added this
)

const Product = mongoose.model("Product", productSchema) 
export default Product;