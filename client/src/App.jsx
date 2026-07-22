import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Dashboard from "./pages/Dashboard";
import AddPolicy from "./pages/AddPolicy";
import ViewPolicies from "./pages/ViewPolicies";
import EditPolicy from "./pages/EditPolicy";
import ViewPolicy from "./pages/ViewPolicy";
import Login from "./pages/Login";
import Profile from "./pages/Profile";

import ProtectedRoute from "./components/ProtectedRoute";


function App() {

  return (

    <BrowserRouter>

      <Routes>


        {/* Public Route */}
        <Route 
          path="/login" 
          element={<Login />} 
        />



        {/* Protected Routes */}

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />



        <Route
          path="/add"
          element={
            <ProtectedRoute>
              <AddPolicy />
            </ProtectedRoute>
          }
        />



        <Route
          path="/policies"
          element={
            <ProtectedRoute>
              <ViewPolicies />
            </ProtectedRoute>
          }
        />



        <Route
          path="/edit/:id"
          element={
            <ProtectedRoute>
              <EditPolicy />
            </ProtectedRoute>
          }
        />



        <Route
          path="/policy/:id"
          element={
            <ProtectedRoute>
              <ViewPolicy />
            </ProtectedRoute>
          }
        />

        <Route
  path="/profile"
  element={
    <ProtectedRoute>
      <Layout>
        <Profile />
      </Layout>
    </ProtectedRoute>
  }
/>


      </Routes>

    </BrowserRouter>

  );

}


export default App;