import { fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { baseURL } from '../utils/axios';
import { getAccessToken, refreshSession } from './session';

const rawBaseQuery = fetchBaseQuery({ baseUrl: baseURL });

// El token solo se agrega a pedidos a nuestra API (no a APIs externas)
const isOwnApi = (url) => !url.startsWith('http') || url.startsWith(`${baseURL}/`);

const withToken = (args) => {
  const request = typeof args === 'string' ? { url: args } : args;
  const token = getAccessToken();
  if (!token || !isOwnApi(request.url)) return request;

  const headers = new Headers(request.headers);
  headers.set('Authorization', `Bearer ${token}`);
  return { ...request, headers };
};

export const baseQuery = async (args, api, extraOptions) => {
  let result = await rawBaseQuery(withToken(args), api, extraOptions);
  const url = typeof args === 'string' ? args : args.url;

  // Access token vencido: se renueva y se reintenta una vez
  if (result.error?.status === 401 && isOwnApi(url)) {
    try {
      await refreshSession();
      result = await rawBaseQuery(withToken(args), api, extraOptions);
    } catch {
      // La sesión ya no es válida
    }
  }

  return result;
};
