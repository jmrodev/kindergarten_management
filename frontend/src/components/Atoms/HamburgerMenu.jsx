import './HamburgerMenu.css';

const HamburgerMenu = ({ isOpen, onClick, className = '', ariaLabel = 'Abrir menú' }) => {
  return (
    <button
      className={`hamburger ${isOpen ? 'hamburger--open' : ''} ${className}`}
      onClick={onClick}
      aria-label={ariaLabel}
      type="button"
    >
      <span className="hamburger__line"></span>
      <span className="hamburger__line"></span>
      <span className="hamburger__line"></span>
    </button>
  );
};

export default HamburgerMenu;