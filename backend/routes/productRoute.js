import express from "express";
import { createProduct, getAllProducts, bookOrder, getUserOrders } from "../controllers/productController.js";
import upload from "../middlewares/upload.js";
import { isAdmin } from "../middlewares/isAdmin.js";

const router = express.Router();

router.post("/create", isAdmin, upload.array("images", 5), createProduct);    
// 'images' is the field name, max 5 images
// Get All Products Admin can see all products
router.get("/", getAllProducts);
router.post("/book-order", bookOrder); // Route for booking orders
router.get("/orders/:userId", getUserOrders); // Route for fetching user orders

export default router;
