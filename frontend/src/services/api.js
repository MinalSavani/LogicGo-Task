// src/services/api.js
import axios from "axios";

const API_URL = "http://localhost:5000/api/products"; // your backend endpoint

export const getProducts = async (category) => {
  const url = category ? `${API_URL}?category=${category}` : API_URL;
  return axios.get(url);
};

export const addProduct = async (data) => {
  return axios.post(API_URL, data);
};

export const updateProduct = async (id, data) => {
  return axios.put(`${API_URL}/${id}`, data);
};

export const deleteProduct = async (id) => {
  return axios.delete(`${API_URL}/${id}`);
};
