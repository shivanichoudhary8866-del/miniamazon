import axios from 'axios';

const api = axios.create({
  baseURL: 'https://fakestoreapi.com',
});

// Fetch ALL products
export const fetchProducts = async () => {
  const response = await api.get('/products');
  return response.data;
};

// Fetch ONE product (This was likely missing!)
export const fetchProductById = async (id) => {
  const response = await api.get(`/products/${id}`);
  return response.data;
};