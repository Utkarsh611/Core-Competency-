import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ROUTES } from "./lib/routes";
import LandingPage from "./pages/LandingPage";
import InstructionsPage from "./pages/InstructionsPage";
import WrittenTestPage from "./pages/WrittenTestPage";
import ReadingTestPage from "./pages/ReadingTestPage";
import TeamworkTestPage from "./pages/TeamworkTestPage";
import SuccessionPlanTestPage from "./pages/SuccessionPlanTestPage";
import ProblemSolvingTestPage from "./pages/ProblemSolvingTestPage";
import OralCommTestPage from "./pages/OralCommTestPage";
import NumeracyTestPage from "./pages/NumeracyTestPage";
import ResultPage from "./pages/ResultPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={ROUTES.landing} element={<LandingPage />} />
        <Route path={ROUTES.instructions} element={<InstructionsPage />} />
        <Route path={ROUTES.written} element={<WrittenTestPage />} />
        <Route path={ROUTES.reading} element={<ReadingTestPage />} />
        <Route path={ROUTES.teamwork} element={<TeamworkTestPage />} />
        <Route path={ROUTES.successionPlanning} element={<SuccessionPlanTestPage />} />
        <Route path={ROUTES.problemSolving} element={<ProblemSolvingTestPage />} />
        <Route path={ROUTES.oralCommunication} element={<OralCommTestPage />} />
        <Route path={ROUTES.numeracy} element={<NumeracyTestPage />} />
        <Route path={ROUTES.result} element={<ResultPage />} />
      </Routes>
    </BrowserRouter>
  );
}
