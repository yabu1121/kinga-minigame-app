import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "~/styles/globals.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <h1 className="text-5xl font-extrabold text-k-red">Kinga!!</h1>
  </StrictMode>,
);
