import React from "react";
import ReactDOM from "react-dom/client";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import App from "./App.tsx";

import "./styles/globals.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <NextThemesProvider attribute="class" defaultTheme="dark">
      <App />
    </NextThemesProvider>
  </React.StrictMode>
);
