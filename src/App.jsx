import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { UserProvider } from './contexts/UserContext';
import { ClientProvider } from './contexts/ClientContext';
import HomePage from './pages/HomePage';
import AdminLayout from './components/layout/AdminLayout';
import Dashboard from './pages/admin/Dashboard';
import Clientes from './pages/admin/Clientes';
import ClientesSelecionados from './pages/admin/ClientesSelecionados';
import './App.css';

function App() {
  return (
    <UserProvider>
      <ClientProvider>
        <Router>
          <div className="App">
            <Routes>
              <Route path="/" element={<HomePage />} />
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="clientes" element={<Clientes />} />
              <Route path="clientes-selecionados" element={<ClientesSelecionados />} />
              <Route path="relatorios" element={<div>Relatórios - Em breve</div>} />
              <Route path="configuracoes" element={<div>Configurações - Em breve</div>} />
            </Route>
            </Routes>
          </div>
        </Router>
      </ClientProvider>
    </UserProvider>
  );
}

export default App;
