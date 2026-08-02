import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import OwnerDashboard from "./pages/OwnerDashboard";
import ManagerDashboard from "./pages/ManagerDashboard";
import StaffDashboard from "./pages/StaffDashboard";
import Billing from "./pages/Billing";
import CreateBill from "./pages/Createbill";
import Layout from "./components/Layout";
import Footer from "./components/Footer";


function App() {
  return (
    <BrowserRouter>
      <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <Routes>

          <Route
            path="/"
            element={<Navigate to="/login" replace />}
          />

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/register"
            element={<Register />}
          />


          <Route
            path="/owner"
            element={<OwnerDashboard />}
          />

          <Route
            path="/manager-dashboard"
            element={
              <Layout>
                <ManagerDashboard />
              </Layout>
            }
          />

          <Route
            path="/staff"
            element={<StaffDashboard />}
          />
          <Route
            path="/billing"
            element={
              <Layout>
                <Billing />
              </Layout>
            }
          />
          <Route
            path="/create-bill"
            element={
              <Layout>
                <CreateBill />
              </Layout>
            }
          />


        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  );
}


export default App;
