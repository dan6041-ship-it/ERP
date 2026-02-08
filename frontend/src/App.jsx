import { Route, Routes } from "react-router-dom";
import DashboardLayout from "./layouts/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import Clients from "./pages/Clients";
import Services from "./pages/Services";
import Finances from "./pages/Finances";
import Agenda from "./pages/Agenda";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import Login from "./pages/Login";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/"
        element={
          <DashboardLayout>
            <Dashboard />
          </DashboardLayout>
        }
      />
      <Route
        path="/clientes"
        element={
          <DashboardLayout>
            <Clients />
          </DashboardLayout>
        }
      />
      <Route
        path="/servicios"
        element={
          <DashboardLayout>
            <Services />
          </DashboardLayout>
        }
      />
      <Route
        path="/finanzas"
        element={
          <DashboardLayout>
            <Finances />
          </DashboardLayout>
        }
      />
      <Route
        path="/agenda"
        element={
          <DashboardLayout>
            <Agenda />
          </DashboardLayout>
        }
      />
      <Route
        path="/reportes"
        element={
          <DashboardLayout>
            <Reports />
          </DashboardLayout>
        }
      />
      <Route
        path="/configuracion"
        element={
          <DashboardLayout>
            <Settings />
          </DashboardLayout>
        }
      />
    </Routes>
  );
}
