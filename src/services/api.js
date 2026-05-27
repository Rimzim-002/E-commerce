import axios from 'axios';
import { productsSeed } from '../data/products';
import { mockOrders } from '../data/mockOrders';
import { DEMO_USERS } from '../constants/app';

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/mock-api',
  timeout: 8000,
});

const delay = (payload, ms = 350) =>
  new Promise((resolve) => {
    setTimeout(() => resolve({ data: payload }), ms);
  });

export const mockApi = {
  getProducts: () => delay(productsSeed),
  getProduct: (id) => delay(productsSeed.find((product) => product.id === id)),
  getOrders: () => delay(mockOrders),
  getUsers: () => delay(DEMO_USERS),
};

export default apiClient;
