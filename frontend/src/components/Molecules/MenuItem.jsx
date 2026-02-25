import { Link } from 'react-router-dom';
import './Menu.css';

const MenuItem = ({ children, active = false, href = '#', onClick, className = '', ...props }) => {
  const linkClasses = `menu__link ${active ? 'menu__link--active' : ''}`;

  const content = (
    <li className={`menu__item ${className}`}>
      {href.startsWith('/') ? (
        <Link to={href} className={linkClasses} onClick={onClick} {...props}>
          {children}
        </Link>
      ) : (
        <a href={href} className={linkClasses} onClick={onClick} {...props}>
          {children}
        </a>
      )}
    </li>
  );

  return content;
};

export default MenuItem;