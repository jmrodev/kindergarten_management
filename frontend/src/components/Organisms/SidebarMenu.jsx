import { useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Menu from '../Molecules/Menu';
import MenuItem from '../Molecules/MenuItem';
import Text from '../Atoms/Text';
import Icon from '../Atoms/Icon';
import Button from '../Atoms/Button';
import './Sidebar.css';

const SidebarMenu = ({
  items,
  collapsed = false,
  onToggleCollapse,
  title = 'Menú',
  currentPath,
  ...props
}) => {
  const location = useLocation();
  const actualCurrentPath = currentPath || location.pathname;

  return (
    <Sidebar collapsed={collapsed} {...props}>
      <div className="sidebar__header">
        <Text variant="h3" className={`sidebar__title ${collapsed ? 'sidebar__title--collapsed' : ''}`}>
          {title}
        </Text>
        <Button
          variant="secondary"
          size="small"
          className="sidebar__toggle"
          onClick={onToggleCollapse}
          title={collapsed ? 'Expandir' : 'Contraer'}
        >
          {collapsed ? '→' : '←'}
        </Button>
      </div>
      <Menu className="sidebar__menu">
        {items.map((item, index) => (
          <MenuItem
            key={index}
            href={item.path}
            active={actualCurrentPath === item.path}
            onClick={item.onClick}
            className="sidebar__menu-item"
          >
            {item.icon && <Icon src={item.icon} size={20} className="sidebar__icon" />}
            {!collapsed && <span className="sidebar__label">{item.label}</span>}
          </MenuItem>
        ))}
      </Menu>
    </Sidebar>
  );
};

export default SidebarMenu;