import axios from "axios";

// En producción se define VITE_API_URL; sin ella se usa el backend local
export const baseURL = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/+$/, '');

export default axios.create({
  baseURL: baseURL,
  withCredentials: true,
})