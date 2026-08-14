import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import AppLayout from "./components/layout/AppLayout";
import ProtectedRoute from "./components/auth/ProtectedRoute";

import Dashboard from "./pages/Dashboard";
import AuditLogs from "./pages/AuditLogs";
import Integrity from "./pages/Integrity";
import SecurityAlerts from "./pages/SecurityAlerts";
import Settings from "./pages/Settings";
import Login from "./pages/Login";

export default function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* Public route */}

        <Route
          path="/login"
          element={<Login />}
        />


        {/* Protected routes */}

        <Route element={<ProtectedRoute />}>

          <Route element={<AppLayout />}>

            <Route
              path="/"
              element={<Dashboard />}
            />

            <Route
              path="/audit-logs"
              element={<AuditLogs />}
            />

            <Route
              path="/integrity"
              element={<Integrity />}
            />

            <Route
              path="/alerts"
              element={<SecurityAlerts />}
            />

            <Route
              path="/settings"
              element={<Settings />}
            />

          </Route>

        </Route>

      </Routes>

    </BrowserRouter>
  );
}