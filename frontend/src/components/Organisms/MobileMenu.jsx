import { useLocation } from 'react-router-dom';
import { Link } from 'react-router-dom';
import Icon from '../Atoms/Icon';
import './mobile-menu.css';

const MobileMenu = ({ items, title, currentPath, onClose }) => {
    const location = useLocation();
    const actualCurrentPath = currentPath || location.pathname;

    const handleMenuItemClick = () => {
        if (onClose) {
            onClose();
        }
    };

    return (
        <div className="mobile-menu">
            <header className="mobile-menu__header">
                <h2 className="mobile-menu__title">{title}</h2>
                <button className="mobile-menu__close" onClick={onClose} aria-label="Cerrar menú">
                    ✕
                </button>
            </header>

            <nav className="mobile-menu__nav">
                <ul className="mobile-menu__list">
                    {items.map((item, index) => (
                        <li key={index} className="mobile-menu__item">
                            <Link
                                to={item.path}
                                className={`mobile-menu__link ${actualCurrentPath === item.path ? 'mobile-menu__link--active' : ''}`}
                                onClick={handleMenuItemClick}
                            >
                                {item.icon && <Icon src={item.icon} size={20} className="mobile-menu__icon" />}
                                <span className="mobile-menu__label">{item.label}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>
        </div>
    );
};

export default MobileMenu;
