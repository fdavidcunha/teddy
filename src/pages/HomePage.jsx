import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';
import '../styles/HomePage.css';

const HomePage = () => {
  const [userName, setUserName] = useState('');
  const navigate = useNavigate();
  const { login } = useUser();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (userName.trim()) {
      // Salva o nome do usuário no contexto
      login(userName.trim());
      // Navega para o admin
      navigate('/admin');
    }
  };

  return (
    <div className="home-page">
      <div className="home-container">
        <div className="welcome-section">
          <h1 className="app-title">Sistema de Clientes</h1>
          <p className="app-subtitle">Gerencie seus clientes de forma simples e eficiente</p>
        </div>
        
        <div className="login-section">
          <h2 className="login-title">Bem-vindo!</h2>
          <p className="login-subtitle">Digite seu nome para continuar</p>
          
          <form onSubmit={handleSubmit} className="login-form">
            <div className="input-group">
              <label htmlFor="userName" className="input-label">
                Seu nome:
              </label>
              <input
                type="text"
                id="userName"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="Digite seu nome aqui..."
                className="name-input"
                required
              />
            </div>
            
            <button 
              type="submit" 
              className="continue-button"
              disabled={!userName.trim()}
            >
              Continuar
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
