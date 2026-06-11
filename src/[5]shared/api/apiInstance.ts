import axios from "axios";
import QueryString from "qs";

import { Tokens } from "../types/global";

export const baseUrl = `${import.meta.env.VITE_API_URL}`;
export const apiInstance = axios.create({
  baseURL: baseUrl,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  paramsSerializer: (params) => {
    return QueryString.stringify(params, { arrayFormat: "repeat" });
  },
});

apiInstance.interceptors.request.use(
  (config) => {
    const accessToken = localStorage.getItem(Tokens.Access);

    if (accessToken && config.headers) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);
