import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import { Toaster } from "sonner";
import "~/styles/globals.css";
import { ApiProvider } from "./ApiProvider";
import { ChoicePage } from "./pages/ChoicePage";
import { CustomPage } from "./pages/CustomPage";
import { CustomPlayPage } from "./pages/CustomPlayPage";
import { GamePage } from "./pages/GamePage";
import { HowToPage } from "./pages/HowToPage";
import { RankingPage } from "./pages/RankingPage";
import { ResultPage } from "./pages/ResultPage";
import { SharePage } from "./pages/SharePage";
import { TopPage } from "./pages/TopPage";
import { unlockSoundOnClick } from "./sound/play";

unlockSoundOnClick();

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
          <Route path="/ranking" element={<RankingPage />} />
          <Route path="/howto" element={<HowToPage />} />
          <Route path="/custom" element={<CustomPage />} />
          <Route path="/custom/play" element={<CustomPlayPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
      <Toaster position="bottom-center" richColors />
    </ApiProvider>
  </StrictMode>,
);
