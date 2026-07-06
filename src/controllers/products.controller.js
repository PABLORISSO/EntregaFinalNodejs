import {
  getAllProductsService,
  getProductByIdService,
  createProductService,
  deleteProductService,
  updateProductService    
} from "../services/products.service.js";

export const getAllProducts = async (req, res) => {
  try {
    const products = await getAllProductsService();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener productos" });
  }
};

export const getProductById = async (req, res) => {
  try {
    const product = await getProductByIdService(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Producto no encontrado" });
    }

    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener producto" });
  }
};

export const createProduct = async (req, res) => {
  try {
    const producto = req.body.producto;

    if (!producto) {
      return res.status(400).json({ message: "Información del producto requerida" });
    }

    const id = await createProductService(producto);

    res.status(201).json({
      id,
      ...producto
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    await deleteProductService(req.params.id);
    res.status(200).json({ message: "Producto eliminado correctamente" });
  } catch (error) {
    res.status(500).json({ message: "Error al eliminar producto" });
  }
};

export const updateProduct = async (req, res) => {
  try {
    console.log("ID recibido:", req.params.id);
    console.log("Body recibido:", req.body);

    await updateProductService(req.params.id, req.body);

    res.status(200).json({ message: "Producto actualizado correctamente" });
  } catch (error) {
    console.log("ERROR EN UPDATE:", error);

    res.status(500).json({
      message: "Error al actualizar producto",
      error: error.message
    });
  }
};
