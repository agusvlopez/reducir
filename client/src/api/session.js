import axios from 'axios';
import { baseURL } from '../utils/axios';

// El access token vive solo en memoria
let accessToken = null;
let pendingRefresh = null;
let onExpired = () => {};

export const getAccessToken = () => accessToken;
export const setToken = (token) => { accessToken = token; };
export const setOnSessionExpired = (callback) => { onExpired = callback; };

// El refresh token rota en cada uso: nunca debe haber dos pedidos en paralelo
export const refreshSession = () => {
  pendingRefresh ??= axios
    .post(`${baseURL}/tokens`, {}, { withCredentials: true })
    .then(({ data }) => {
      accessToken = data.accessToken;
      return data;
    })
    .catch((error) => {
      accessToken = null;
      onExpired();
      throw error;
    })
    .finally(() => { pendingRefresh = null; });

  return pendingRefresh;
};
