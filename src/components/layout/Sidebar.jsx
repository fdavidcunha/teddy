import React from 'react';
import { NavLink } from 'react-router-dom';
import { useUser } from '../../contexts/UserContext';
import './styles/Sidebar.css';

const Sidebar = ({ collapsed }) => {
  const { user } = useUser();
  const menuItems = [
    {
      path: '/admin',
      label: 'Dashboard',
      icon: '📊'
    },
    {
      path: '/admin/clientes',
      label: 'Clientes',
      icon: '👥'
    },
    {
      path: '/admin/clientes-selecionados',
      label: 'Clientes Selecionados',
      icon: '✅'
    },
    {
      path: '/admin/relatorios',
      label: 'Relatórios',
      icon: '📈'
    },
    {
      path: '/admin/configuracoes',
      label: 'Configurações',
      icon: '⚙️'
    }
  ];

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <h2 className={`logo ${collapsed ? 'collapsed' : ''}`}>
          {collapsed ? 'TC' : 'Teddy CRM'}
        </h2>
      </div>
      
      <nav className="sidebar-nav">
        <ul className="nav-list">
          {menuItems.map((item) => (
            <li key={item.path} className="nav-item">
              <NavLink
                to={item.path}
                end={item.path === '/admin'} // Só ativo quando for exatamente /admin
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active' : ''} ${collapsed ? 'collapsed' : ''}`
                }
                title={collapsed ? item.label : ''}
              >
                <span className="nav-icon">{item.icon}</span>
                {!collapsed && <span className="nav-label">{item.label}</span>}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      
      <div className="sidebar-footer">
        <div className={`user-info ${collapsed ? 'collapsed' : ''}`}>
          <div className="user-avatar">👤</div>
          {!collapsed && (
            <div className="user-details">
              <span className="user-name">{user.name || 'Admin'}</span>
              <span className="user-role">Administrador</span>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
