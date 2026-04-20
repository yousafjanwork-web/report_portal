import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import DashboardLayout from "./pages/DashboardLayout";

// ProtectedRoute — checks if user is logged in
// If YES → show the page (children)
// If NO  → send back to login
function ProtectedRoute({ children }) {
  // ← lowercase children
  const isLoggedIn = localStorage.getItem("zaheen_auth");

  if (isLoggedIn) {
    return children; // ← lowercase children
  } else {
    return <Navigate to="/" replace />;
  }
}

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route
          path="/dashboard/*"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
