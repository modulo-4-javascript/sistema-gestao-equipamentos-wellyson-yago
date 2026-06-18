import { createRoot } from "react-dom/client";
import "antd/dist/reset.css";
import App from "../src/app/App.tsx";
import { ThemeProvider } from "styled-components";
import { theme } from "./theme/index.ts";

createRoot(document.getElementById("root")!).render(
  <ThemeProvider theme={theme}>
    <App />
  </ThemeProvider>,
);
