import React, { useState, useEffect } from 'react';
import './styles/ClientModal.css';

const ClientModal = ({ isOpen, onClose, onSave, client = null, isLoading = false }) => {
  const [formData, setFormData] = useState({
    nome: '',
    salario: '',
    valorEmpresa: '',
    ativo: true
  });

  const [errors, setErrors] = useState({});

  // Atualiza os dados do formulário quando o cliente muda
  useEffect(() => {
    if (client) {
      setFormData({
        nome: client.nome || '',
        salario: client.salario?.toString() || '',
        valorEmpresa: client.valorEmpresa?.toString() || '',
        ativo: client.ativo !== undefined ? client.ativo : true
      });
    } else {
      setFormData({
        nome: '',
        salario: '',
        valorEmpresa: '',
        ativo: true
      });
    }
    setErrors({});
  }, [client]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Limpa erro quando usuário começa a digitar
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.nome.trim()) {
      newErrors.nome = 'Nome é obrigatório';
    }

    if (!formData.salario.trim()) {
      newErrors.salario = 'Salário é obrigatório';
    } else if (isNaN(parseFloat(formData.salario)) || parseFloat(formData.salario) < 0) {
      newErrors.salario = 'Salário deve ser um número válido';
    }

    if (!formData.valorEmpresa.trim()) {
      newErrors.valorEmpresa = 'Valor da empresa é obrigatório';
    } else if (isNaN(parseFloat(formData.valorEmpresa)) || parseFloat(formData.valorEmpresa) < 0) {
      newErrors.valorEmpresa = 'Valor da empresa deve ser um número válido';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      const clientData = {
        ...formData,
        salario: parseFloat(formData.salario),
        valorEmpresa: parseFloat(formData.valorEmpresa)
      };
      
      onSave(clientData);
      handleClose();
    }
  };

  const handleClose = () => {
    setFormData({
      nome: '',
      salario: '',
      valorEmpresa: '',
      ativo: true
    });
    setErrors({});
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{client ? 'Editar Cliente' : 'Novo Cliente'}</h2>
          <button className="close-btn" onClick={handleClose}>
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label htmlFor="nome" className="form-label">
              Nome do Cliente *
            </label>
            <input
              type="text"
              id="nome"
              name="nome"
              value={formData.nome}
              onChange={handleInputChange}
              className={`form-input ${errors.nome ? 'error' : ''}`}
              placeholder="Digite o nome do cliente"
            />
            {errors.nome && <span className="error-message">{errors.nome}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="salario" className="form-label">
              Salário *
            </label>
            <div className="input-with-currency">
              <span className="currency-symbol">R$</span>
              <input
                type="number"
                id="salario"
                name="salario"
                value={formData.salario}
                onChange={handleInputChange}
                className={`form-input ${errors.salario ? 'error' : ''}`}
                placeholder="0,00"
                step="0.01"
                min="0"
              />
            </div>
            {errors.salario && <span className="error-message">{errors.salario}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="valorEmpresa" className="form-label">
              Valor da Empresa *
            </label>
            <div className="input-with-currency">
              <span className="currency-symbol">R$</span>
              <input
                type="number"
                id="valorEmpresa"
                name="valorEmpresa"
                value={formData.valorEmpresa}
                onChange={handleInputChange}
                className={`form-input ${errors.valorEmpresa ? 'error' : ''}`}
                placeholder="0,00"
                step="0.01"
                min="0"
              />
            </div>
            {errors.valorEmpresa && <span className="error-message">{errors.valorEmpresa}</span>}
          </div>

          <div className="form-group checkbox-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="ativo"
                checked={formData.ativo}
                onChange={handleInputChange}
                className="checkbox-input"
              />
              <span className="checkbox-custom"></span>
              <span className="checkbox-text">Cliente Ativo</span>
            </label>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={handleClose} disabled={isLoading}>
              Cancelar
            </button>
            <button type="submit" className="btn-primary" disabled={isLoading}>
              {isLoading ? (
                <>
                  <span className="loading-spinner-small"></span>
                  {client ? 'Atualizando...' : 'Salvando...'}
                </>
              ) : (
                client ? 'Atualizar' : 'Salvar'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ClientModal;
