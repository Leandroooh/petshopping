import axios from 'axios';

// Criando uma BaseURL para não precisar utilizar no Get.
export const api = axios.create({
  baseURL: 'http://localhost:3000/',
});
