import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { ToastProvider } from "./components/toast";
import LoginPage from "./pages/Login";
import RegisterPage from "./pages/Register";
import DashboardPage from "./pages/Dashboard";
import StudentsPage from "./pages/Students";
import CustomersPage from "./pages/Customers";
import AnalyticsPage from "./pages/Analytics";
import SettingsPage from "./pages/Settings";
import AdminPage from "./pages/Admin";
import { AppLayout } from "./components/Layout";
import { Protected } from "./routes/Protected";
import { ProtectedRole } from "./routes/ProtectedRole";
import { LanguageProvider } from "./i18n/LanguageContext";

function Shell({ children }: { children: JSX.Element }) {
  return <AppLayout>{children}</AppLayout>;
}

export default function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <ToastProvider>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            <Route
              path="/"
              element={
                <Protected>
                  <Shell>
                    <DashboardPage />
                  </Shell>
                </Protected>
              }
            />
            <Route
              path="/students"
              element={
                <Protected>
                  <Shell>
                    <StudentsPage />
                  </Shell>
                </Protected>
              }
            />
            <Route
              path="/customers"
              element={
                <Protected>
                  <Shell>
                    <CustomersPage />
                  </Shell>
                </Protected>
              }
            />
            <Route
              path="/analytics"
              element={
                <Protected>
                  <Shell>
                    <AnalyticsPage />
                  </Shell>
                </Protected>
              }
            />
            <Route
              path="/admin"
              element={
                <ProtectedRole role="ADMIN">
                  <Shell>
                    <AdminPage />
                  </Shell>
                </ProtectedRole>
              }
            />
            <Route
              path="/settings"
              element={
                <Protected>
                  <Shell>
                    <SettingsPage />
                  </Shell>
                </Protected>
              }
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </ToastProvider>
      </LanguageProvider>
    </BrowserRouter>
  );
}
