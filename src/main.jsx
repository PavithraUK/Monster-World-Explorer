import React from "react";
import ReactDOM from "react-dom/client";

import { BrowserRouter } from "react-router-dom";

import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

import { queryClient } from "./app/queryClients.js";
import { FavoritesProvider } from "./app/FavoritesContext";

import App from "./App";

import "./index.css";
import { ThemeProvider } from "./app/ThemeContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <FavoritesProvider>
          <ReactQueryDevtools initialIsOpen={false} />
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </FavoritesProvider>
      </ThemeProvider>
    </QueryClientProvider>
  </React.StrictMode>,
);
