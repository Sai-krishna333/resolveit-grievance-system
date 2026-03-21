import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { GoogleOAuthProvider } from '@react-oauth/google';

<GoogleOAuthProvider clientId="513333160763-ush095rngip8evlat13cqrj0dkhp1o98.apps.googleusercontent.com">
  <App />
</GoogleOAuthProvider>
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <GoogleOAuthProvider clientId="513333160763-ush095rngip8evlat13cqrj0dkhp1o98.apps.googleusercontent.com">
      <App />
    </GoogleOAuthProvider>
  </React.StrictMode>
);