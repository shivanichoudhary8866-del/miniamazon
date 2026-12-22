import axios from 'axios';

const api = axios.create({
  baseURL: 'https://fakestoreapi.com',
});

export const fetchProducts = async () => {
  const { data } = await api.get('/products');
  if (!Array.isArray(data)) {
    throw new Error('Expected a list of products');
  }
  return data;
};

export const fetchProductById = async (id) => {
  const { data } = await api.get(`/products/${id}`);
  if (data?.id == null) {
    throw new Error('Product not found');
  }
  return data;
};
