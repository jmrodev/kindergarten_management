import './Menu.css';

const Menu = ({ children, vertical = true, className = '', ...props }) => {
  return (
    <ul className={`menu ${vertical ? 'menu--vertical' : 'menu--horizontal'} ${className}`} {...props}>
      {children}
    </ul>
  );
};

export default Menu;