import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import { Toaster } from "sonner";
import "~/styles/globals.css";
import { ApiProvider } from "./ApiProvider";
import { ChoicePage } from "./pages/ChoicePage";
import { GamePage } from "./pages/GamePage";
import { ResultPage } from "./pages/ResultPage";
import { SharePage } from "./pages/SharePage";
import { TopPage } from "./pages/TopPage";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ApiProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<TopPage />} />
          <Route path="/choice" element={<ChoicePage />} />
          <Route path="/game" element={<GamePage />} />
          <Route path="/game/result" element={<ResultPage />} />
          <Route path="/game/share" element={<SharePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
      <Toaster position="bottom-center" richColors />
    </ApiProvider>
  </StrictMode>,
);
