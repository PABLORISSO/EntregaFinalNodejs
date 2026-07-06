






import {
  collection,
  getDocs,
  doc,
  getDoc,
  addDoc,
  deleteDoc,
  updateDoc
} from "firebase/firestore/lite";




import { db } from "../config/firebase.config.js";

const productsCollection = collection(db, "products");

export const getAllProductsModel = async () => {
  const snapshot = await getDocs(productsCollection);

  const products = snapshot.docs.map((documento) => ({
    id: documento.id,
    ...documento.data()
  }));

  return products;
};

export const getProductByIdModel = async (id) => {
  const productRef = doc(db, "products", id);
  const snapshot = await getDoc(productRef);

  if (!snapshot.exists()) {
    return null;
  }

  return {
    id: snapshot.id,
    ...snapshot.data()
  };
};

export const createProductModel = async (producto) => {
  const docRef = await addDoc(productsCollection, producto);
  return docRef.id;
};

export const deleteProductModel = async (id) => {
  const productRef = doc(db, "products", id);
  await deleteDoc(productRef);
  return true;
};


export const updateProductModel = async (id, data) => {
  const productRef = doc(db, "products", id);

  await updateDoc(productRef, data);

  return true;
};