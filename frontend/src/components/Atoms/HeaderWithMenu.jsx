import HamburgerMenu from './HamburgerMenu';
import Button from './Button';

const HeaderWithMenu = ({ children, onMenuToggle, isMenuOpen, className = '', title = 'Sistema de Gestión', onLogout, ...props }) => {
  return (
    <div className={`header-wrapper ${className}`} {...props}>
      <div className="header-wrapper__left">
        <HamburgerMenu
          isOpen={isMenuOpen}
          onClick={onMenuToggle}
          ariaLabel="Toggle navigation menu"
        />
        <div className="header-wrapper__title-wrap">
          <h1 className="header-wrapper__title">{title}</h1>
        </div>
      </div>

      <div className="header-wrapper__actions">
        {onLogout && (
          <Button variant="secondary" size="small" onClick={onLogout}>
            Cerrar Sesión
          </Button>
        )}
      </div>
      {children}
    </div>
  );
};

export default HeaderWithMenu;