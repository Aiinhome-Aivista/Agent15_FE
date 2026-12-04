import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Upload from './pages/Upload';
import Rulebook from './pages/Rulebook';
import Datasets from './pages/Datasets';
import VendorTrends from './pages/VendorTrends';
import PurchaseTrends from './pages/PurchaseTrends';
import ExceptionCases from './pages/ExceptionCases';
import Alerts from './pages/Alerts';
import AdminLayout from './layouts/AdminLayout';
import Features from './pages/Features';
import About from './pages/About';
// import AIChat from './pages/AIChat';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/features" element={<Features />} />
      <Route path="/about" element={<About />} />
      <Route path="/login" element={<Login />} />
      
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Navigate to="dashboard" />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="connectors" element={<Upload />} />
        <Route path="rulebook" element={<Rulebook />} />
        <Route path="vendor-trends" element={<VendorTrends />} />
        <Route path="purchase-trends" element={<PurchaseTrends />} />
        <Route path="exception-cases" element={<ExceptionCases />} />
        <Route path="alerts" element={<Alerts />} />
        <Route path="datasets" element={<Datasets />} />
        {/* <Route path="chat" element={<AIChat />} /> */}
        <Route path="settings" element={<div className="p-8"><h1 className="text-2xl font-bold text-slate-800">Settings</h1><p className="mt-4 text-slate-600">Settings configuration coming soon...</p></div>} />
      </Route>
    </Routes>
  );
}

export default App;
