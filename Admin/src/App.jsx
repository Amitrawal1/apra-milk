import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Products from "./pages/Products";
import Subscriptions from "./pages/Subscriptions";
import Deliveries from "./pages/Deliveries";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  const [count, setCount] = useState(0)

  return (
    <> 
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<ProtectedRoute allowedRoles={["admin"]}> 
            <Layout> <Dashboard /> </Layout>
            </ProtectedRoute>
          }/>

          <Route path="/products" element={<ProtectedRoute allowedRoles={["admin"]}>
            <Layout> <Products /> </Layout>
          </ProtectedRoute>
          }/>

          <Route path="/subscriptions" element={<ProtectedRoute allowedRoles={["admin"]}>
            <Layout> <Subscriptions /> </Layout>
          </ProtectedRoute>
          }/>

          <Route path="/deliveries" element={
            <ProtectedRoute allowedRoles={["admin", "staff"]}>
              <Layout>
                <Deliveries />
              </Layout>
            </ProtectedRoute>
          }/>
        </Routes>
      </BrowserRouter> 
    </>
  );
}

export default App



