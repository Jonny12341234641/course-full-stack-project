import Order from '../models/order.js';


/**
 * Creates a new order in the database
 * @param {Object} req.body - The order data to be saved
 * @returns {Promise<void>} Resolves with a JSON object containing the created order
 * @throws {Error} If there is an error while creating the order
 */
export async function createOrder(req, res){
    if(req.user == null){
        res.status(401).json({
            message : "You must be logged in to create an order"
        });
        return;
    }

    try{

        const user = req.user;
        if(user == null){
            res.status(401).json({
                message : "User not found"
            });
            return;
        }

        const orderList = await Order.find().sort({date : -1}).limit(1);

        let newOrderID = "CBC0000001"

        if(orderList.length != 0){
            let lastOrderIDInString = orderList[0].orderID; //CBC0000001
            let lastOrderNumberInString = lastOrderIDInString.replace("CBC", ""); //0000001
            let lastOrderNumber = parseInt(lastOrderNumberInString); //1
            let newOrderNumber = lastOrderNumber + 1;
            let newOrderNumberInString = newOrderNumber.toString().padStart(7, "0"); //0000002
            newOrderID = "CBC" + newOrderNumberInString; //CBC0000002
        }

        let customerName = req.body.customerName;
        if(customerName == null){
            customerName = user.firstName + " " + user.lastName;
        }

        let phone = req.body.phone;
        if(phone == null){
            phone = "Not Provided";
        }

        const itemsInRequest = req.body.items;

        if(itemsInRequest == null){
            res.status(400).json({
                message : "Items not provided"
            });
            return;
        }

        if(!Array.isArray(itemsInRequest)){
            res.status(400).json({
                message : "Items must be a non-empty array"
            });
            return;
        }

        const itemsToBeAdded = [];

        for(let i = 0; i < itemsInRequest.length; i++){
            const item = itemsInRequest[i];
            const product = await Product.findOne({productID : item.productID});

            if(product == null){
                res.status(400).json({
                    message : "Product with ID " + item.productID + " not found",
                    productID : item.productID
                });
                return;
            }

            if(item.quantity == null || item.quantity <= 0){
                res.status(400).json({
                    message : "Insufficient stock for product with ID " + item.productID,
                    productID : item.productID,
                    availableStock : product.stock
                });
                return;
            }

            itemsToBeAdded.push({
                productID : item.productID,
                quantity : item.quantity,
                price : product.price,
                image : product.images[0],
                name : product.name,
            });
        }

        const newOrder = new Order({
            orderID : newOrderID,
            items : itemsToBeAdded,
            customerName : req.body.customerName,
            email : user.email,
            phone : phone,
            address : req.body.address,
            total : req.body.total,
            status : "Pending",
        });

        const savedOrder = await newOrder.save();

        res.status(201).json({
            message : "Order saved successfully",
            order : savedOrder,
        });

    }
    catch(error){
        console.error(error);
        res.status(500).json({
            message : "Failed to create order"
        });
    }
}