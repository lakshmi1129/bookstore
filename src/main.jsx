import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { GoogleOAuthProvider } from "@react-oauth/google";
import ContextSearch from "./context/ContextSearch.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <GoogleOAuthProvider clientId="644379507867-pm1vg61spqp0oldbkvofi3rahmq43ua8.apps.googleusercontent.com">

       <ContextSearch> 
          <App />
        </ContextSearch>
        
      </GoogleOAuthProvider>
    </BrowserRouter>
  </StrictMode>
);
