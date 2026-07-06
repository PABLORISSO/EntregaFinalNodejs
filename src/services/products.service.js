import {
  getAllProductsModel,
  getProductByIdModel,
  createProductModel,
  deleteProductModel,
  updateProductModel
} from "../models/products.model.js";

export const getAllProductsService = async () => {
  return await getAllProductsModel();
};

export const getProductByIdService = async (id) => {
  return await getProductByIdModel(id);
};

export const createProductService = async (producto) => {
  if (!producto.nombre) {
    throw new Error("El nombre del producto es obligatorio");
  }

  if (!producto.precio || producto.precio <= 0) {
    throw new Error("El precio debe ser mayor a cero");
  }

  return await createProductModel(producto);
};

export const deleteProductService = async (id) => {
  return await deleteProductModel(id);
};

export const updateProductService = async (id, data) => {
  return await updateProductModel(id, data);
};          
