import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from '@components/Layout';
import LoginPage from '@pages/LoginPage';
import HomePage from '@pages/HomePage';
import DevicesPage from '@pages/DevicesPage';
import RoomsPages from '@pages/RoomsPages';
import LoansPage from '@pages/LoansPage';
import ReportsPage from '@pages/ReportsPage';
import { useAuth } from '@hooks/useAuth';
import RegisterPage from '@pages/RegisterPage';

const ProtectedRoute = ({ children }) => {
  const { token } = useAuth();
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route index element={<HomePage />} />
          <Route path="/devices" element={<DevicesPage />} />
          <Route path="/rooms" element={<RoomsPages />} />
          <Route path="/loans" element={<LoansPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}