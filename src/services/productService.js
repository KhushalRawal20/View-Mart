import axios from "axios";

const BASE_URL = "https://dummyjson.com";

export const getProducts = async (limit = 8, skip = 0) => {
  try {
    const response = await axios.get(`${BASE_URL}/products`, {
      params: { limit, skip },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getProductById = async (id) => {
  try {
    const response = await axios.get(`${BASE_URL}/products/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};
