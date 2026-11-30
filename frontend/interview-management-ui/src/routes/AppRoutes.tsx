import { BrowserRouter, Routes, Route } from "react-router-dom";

import ImportedQuestionsPage from "../pages/ImportedQuestions/ImportedQuestionsPage";
import LandingPage from "../pages/landing/LandingPage";
import KnowledgeSourcesPage from "../pages/KnowledgeSources/KnowledgeSourcesPage";
import DashboardLayout from "../components/dashboard/DashboardLayout";
import QuestionDetailsPage from "../pages/Questions/QuestionDetailsPage";
import DashboardPage from "../pages/dashboard/DashboardPage";
import ProfilePage from "../pages/Profile/ProfilePage";
import SearchPage from "../pages/Search/SearchPage";
import SearchHistoryPage from "../pages/SearchHistory/SearchHistoryPage";
import AdminsPage from "../components/users/AdminsPage";
import QuestionManagersPage from "../components/users/QuestionManagersPage";
import ViewersPage from "../components/users/ViewersPage";
import QuestionsPage from "../components/questions/QuestionsPage";
import ManageMetadataPage from "../pages/Metadata/ManageMetadataPage";
import InterviewGeneratorPage from "../pages/interview-generator/InterviewGeneratorPage";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Landing */}
        <Route path="/" element={<LandingPage />} />

        {/* Dashboard */}
        <Route path="/dashboard" element={<DashboardPage />} />

        {/* Knowledge Sources */}
        <Route
          path="/knowledge-sources"
          element={<KnowledgeSourcesPage />}
        />

        {/* Imported Questions */}
        <Route
          path="/imported-questions"
          element={<ImportedQuestionsPage />}
        />

        {/* Interview Generator */}
        <Route
          path="/interview-generator"
          element={
            <DashboardLayout>
              <InterviewGeneratorPage />
            </DashboardLayout>
          }
        />

        {/* Profile */}
        <Route
          path="/profile"
          element={
            <DashboardLayout>
              <ProfilePage />
            </DashboardLayout>
          }
        />

        {/* Search */}
        <Route
          path="/search"
          element={
            <DashboardLayout>
              <SearchPage />
            </DashboardLayout>
          }
        />

        {/* Search History */}
        <Route
          path="/search-history"
          element={
            <DashboardLayout>
              <SearchHistoryPage />
            </DashboardLayout>
          }
        />

        {/* Question Details */}
        <Route
          path="/questions/:title"
          element={<QuestionDetailsPage />}
        />

        {/* Questions */}
        <Route
          path="/settings/questions"
          element={
            <DashboardLayout>
              <QuestionsPage />
            </DashboardLayout>
          }
        />

        {/* Metadata */}
        <Route
          path="/settings/metadata"
          element={
            <DashboardLayout>
              <ManageMetadataPage />
            </DashboardLayout>
          }
        />

        {/* Admins */}
        <Route
          path="/settings/admins"
          element={
            <DashboardLayout>
              <AdminsPage />
            </DashboardLayout>
          }
        />

        {/* Question Managers */}
        <Route
          path="/settings/question-managers"
          element={
            <DashboardLayout>
              <QuestionManagersPage />
            </DashboardLayout>
          }
        />

        {/* Viewers */}
        <Route
          path="/settings/viewers"
          element={
            <DashboardLayout>
              <ViewersPage />
            </DashboardLayout>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;