import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { store } from "./redux/store.js";

import 'primereact/resources/themes/lara-light-blue/theme.css'; // theme
import 'primereact/resources/primereact.min.css';               // core css
import 'primeicons/primeicons.css';                             // icons
import 'primeflex/primeflex.css';                               // utility css
import "./index.css";

import { ToastProvider } from "./components/services/ToastContext.jsx";
import App from "./app/App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <ToastProvider>
      <App/>
      </ToastProvider>
    </Provider>
  </StrictMode>
);
