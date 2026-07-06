import express from "express";

import {
  getAllProducts,
  getProductById,
  createProduct,
  deleteProduct,
  updateProduct
} from "../controllers/products.controller.js";

import { authentication } from "../middlewares/authentication.js";

const router = express.Router();

router.get("/", getAllProducts);

router.get("/:id", getProductById);

router.post("/create", authentication, createProduct);

router.delete("/:id", authentication, deleteProduct);

router.put("/:id", authentication, updateProduct);

export default router;