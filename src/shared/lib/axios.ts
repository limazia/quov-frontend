import axios from "axios";

import { env } from "@/env";

export const api = axios.create({
  baseURL: env?.VITE_API_URL,
});

// Interceptor de REQUEST - adiciona o token e o email
api.interceptors.request.use(
  (config) => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");
    const email = params.get("email");

    if (token) {
      config.headers["token"] = token;
      config.headers["email"] = email;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

if (env?.VITE_ENABLE_API_DELAY) {
  api.interceptors.request.use(async (config) => {
    await new Promise((resolve) =>
      setTimeout(resolve, Math.round(Math.random() * 4000)),
    );

    return config;
  });
}
