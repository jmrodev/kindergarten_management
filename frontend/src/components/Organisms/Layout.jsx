import React from 'react';
import './Layout.css';

const Layout = ({ children, sidebar, header, className = '', isMobileMenuOpen = false, onBackdropClick, ...props }) => {
  return (
    <div className={`layout ${className}`}>
      {isMobileMenuOpen && (
        <div className="layout__backdrop" onClick={onBackdropClick}></div>
      )}

      {sidebar && (
        <div className={`layout__sidebar-container ${isMobileMenuOpen ? 'layout__sidebar-container--open' : ''}`}>
          {sidebar}
        </div>
      )}

      <div className="layout__main-container">
        {header && (
          <header className="layout__header">
            {header}
          </header>
        )}

        <main className="layout__body">
          <div className="layout__content">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;