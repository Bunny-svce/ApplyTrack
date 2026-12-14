import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import AppLayout from './components/AppLayout';
import Dashboard from './pages/Dashboard';
import Applications from './pages/Applications';
import NewApplication from './pages/NewApplication';
import EditApplication from './pages/EditApplication';
import AuthPage from './pages/AuthPage';

export default function App() {
  return <Routes>
    <Route path="/login" element={<AuthPage mode="login"/>}/>
    <Route path="/register" element={<AuthPage mode="register"/>}/>
    <Route element={<ProtectedRoute/>}>
      <Route element={<AppLayout/>}>
        <Route index element={<Dashboard/>}/>
        <Route path="/applications" element={<Applications/>}/>
        <Route path="/applications/new" element={<NewApplication/>}/>
        <Route path="/applications/edit/:id" element={<EditApplication/>}/>
      </Route>
    </Route>
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes>;
}
