// import Product from "../models/product.js";
// import { isAdmin } from "./userController.js";

// export async function createProduct(req, res){

//     if(!isAdmin(req)){
//         res.status(403).json({
//             message : "You are not authorized to create a product"
//         })
//         return
//     }

//     try{
//         const productData = req.body;

//     const product = new Product(productData)

//     await product.save()

//     res.json({
//         message : "Product saved successfully",
//         product : product,
//     })
//     }
//     catch(error){
//         console.error(error);
//         res.status(500).json({
//             message : "Failed to create product"
//         })
//     }

    
// }

// export async function getProduct(req, res){

//     console.log("Fetching all the product")

//     try{
//         const products = await Product.find()
//         res.json(products);
//     }
//     catch(error){
//         console.error(error);
//         res.status(500).json({
//             message : "Failed to get products"
//         })
//     }
// }

// export async function deleteProduct(req, res){

//     if(!isAdmin(req)){
//         res.status(403).json({
//             message : "You are not authorized to delete a product"
//         })
//         return
//     }

//     try{
//         const productID = req.params.productID  //getting the product id
//         if(productID == null){
//             res.status(400).json({
//                 message : "Product ID is required"
//             })
//             return;

//         await Product.deleteOne({
//             productID : productID
//         })
//         res.json({
//             message : "Product deleted successfully"
//         })
//         }
//     }catch(error){
//         console.error(error);
//         req.status(500).json({
//             message : "Failed to delete product"
//         })
//     }
// }

// export async function updateProduct(req, res){
//     if(!isAdmin(req)){
//         res.status(403).json({
//             message : "You are not authorized to update a product"
//         })
//         return;
//     }
    
//     try{
//         const productID = req.params.productID;
//         const updatedData = req.body;
//         await Product.updateOne(
//             {productID : productID},
//             {updatedData}
//         );
//         res.json({
//             message : "Product updated successfully"
//         });
//     }catch{
//         console.error(error);
//         res.status(500).json({
//             message : "Failed to update product"
//         })
//     }
// }

// export async function getProductId(req, res){
//     try{
//         const productID = req.params.productID;
//         const product = await Product.findOne({
//             productID : productID
//         });
//         if(product == null){
//             res.status(404).json({
//                 message : "Product not found"
//             })
//             return;
//         }else{
//             res.json(product);
//         }
//         res.json(product);
//     }catch(error){
//         console.error(error);
//         res.status(500).json({
//             message : "Failed to get product"
//         })
//     }
// } 



import Product from "../models/product.js";
import { isAdmin } from "./userController.js";

/**
 * Creates a new product in the database
 * @param {Object} req.body - The product data to be saved
 * @returns {Promise<void>} Resolves with a JSON object containing the created product
 * @throws {Error} If there is an error while creating the product
 */
export async function createProduct(req, res){

    if(!isAdmin(req)){
        res.status(403).json({
            message : "You are not authorized to create a product"
        })
        return
    }

    try{
        const productData = req.body;
        const product = new Product(productData)
        await product.save()

        res.json({
            message : "Product saved successfully",
            product : product,
        })
    }
    catch(error){
        console.error(error);
        res.status(500).json({
            message : "Failed to create product"
        })
    }
}

/**
 * Gets all products from the database
 * @return {Promise<void>} Resolves with a JSON object containing all products
 * @throws {Error} If there is an error while retrieving products from the database
 */
export async function getProduct(req, res){
    try{
        const products = await Product.find()
        res.json(products);
    }
    catch(error){
        console.error(error);
        res.status(500).json({
            message : "Failed to get products"
        })
    }
}

/**
 * Deletes a product from the database
 * @param {Request} req - The request object
 * @param {Response} res - The response object
 * @return {Promise<void>} Resolves with a JSON object containing a success message
 * @throws {Error} If there is an error while deleting the product from the database
 * @requires The request object to contain a productID in the params
 * @requires The user to be an admin
 */
export async function deleteProduct(req, res){

    if(!isAdmin(req)){
        res.status(403).json({
            message : "You are not authorized to delete a product"
        })
        return
    }

    try{
        const productID = req.params.productID;

        if(productID == null){
            res.status(400).json({
                message : "Product ID is required"
            })
            return; 
        } // FIX: Moved closing brace here so deletion is reachable

        await Product.deleteOne({
            productID : productID
        })

        res.json({
            message : "Product deleted successfully"
        })
        
    }catch(error){
        console.error(error);
        res.status(500).json({ // FIX: Changed req.status to res.status
            message : "Failed to delete product"
        })
    }
}

/**
 * Updates a product in the database
 * @param {Request} req - The request object
 * @param {Response} res - The response object
 * @return {Promise<void>} Resolves with a JSON object containing a success message
 * @throws {Error} If there is an error while updating the product in the database
 * @requires The request object to contain a productID in the params and the updated data in the body
 * @requires The user to be an admin
 */
export async function updateProduct(req, res){
    if(!isAdmin(req)){
        res.status(403).json({
            message : "You are not authorized to update a product"
        })
        return;
    }
    
    try{
        const productID = req.params.productID;
        const updatedData = req.body;

        await Product.updateOne(
            {productID : productID},
            { $set: updatedData } // FIX: Used $set to update fields correctly
        );

        res.json({
            message : "Product updated successfully"
        });
    }catch(error){ // FIX: Added 'error' to catch block
        console.error(error);
        res.status(500).json({
            message : "Failed to update product"
        })
    }
}

/**
 * Gets a product from the database
 * @param {Request} req - The request object
 * @param {Response} res - The response object
 * @return {Promise<void>} Resolves with a JSON object containing the product data
 * @throws {Error} If there is an error while retrieving the product from the database
 * @requires The request object to contain a productID in the params
 */
export async function getProductId(req, res){
    try{
        const productID = req.params.productID;
        const product = await Product.findOne({
            productID : productID
        });

        if(product == null){
            res.status(404).json({
            
                message : "Product not found"
            })
            return;
        }else{
            res.json(product);
        }
        // FIX: Removed the duplicate res.json(product) that was here
        
    }catch(error){
        console.error(error);
        res.status(500).json({
            message : "Failed to get product"
        })
    }
}