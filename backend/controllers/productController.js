import Product from "../models/product.js";
import Order from "../models/order.js";
import mongoose from 'mongoose';

// Create Product
export const createProduct = async (req, res) => {
  try {
    const { name, price, description } = req.body;
    const imageUrls = req.files.map((file) => file.path); 
    
    const newProduct = await Product.create({
      name,
      price,
      description,
      images: imageUrls,
    });

    res.status(201).json({ message: "Product created successfully", product: newProduct });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const bookOrder = async (req, res) => {
    try {
        const { items, userId, totalAmount } = req.body;
        
        if (!items || !Array.isArray(items) || items.length === 0) {
            return res.status(400).json({ message: "No items in the order" });
        }

        // Create a new order
        const newOrder = new Order({
            userId,
            items: items.map(item => ({
                productId: item.productId,
                name: item.name,
                price: item.price,
                quantity: item.quantity || 1,
                image: item.image,
                size: item.size || 'N/A'
            })),
            totalAmount,
            status: 'processing'
        });

        await newOrder.save();
        
        res.status(201).json({ 
            message: "Order placed successfully", 
            order: newOrder 
        });
    } catch (error) {
        console.error("Error creating order:", error);
        res.status(500).json({ 
            message: "Error creating order", 
            error: error.message 
        });
    }
};

export const getUserOrders = async (req, res) => {
    try {
        const userId = req.params.userId;
        
        if (!mongoose.Types.ObjectId.isValid(userId)) {
            return res.status(400).json({ message: "Invalid user ID" });
        }

        const orders = await Order.find({ userId })
            .sort({ createdAt: -1 }) // Most recent first
            .populate('items.productId', 'name price');
            
        res.status(200).json({ orders });
    } catch (error) {
        console.error("Error fetching orders:", error);
        res.status(500).json({ 
            message: "Error fetching orders", 
            error: error.message 
        });
    }
};

export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json({ products });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
