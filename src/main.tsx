import { LandingPage } from "./landing/LandingPage";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")!).render((location.pathname === "/" && !location.search && !location.hash ? <LandingPage /> : <App />));
