import './Sidebar.css';

const Sidebar = ({ children, collapsed = false, className = '', ...props }) => {
  return (
    <aside
      className={`sidebar ${collapsed ? 'sidebar--collapsed' : ''} ${className}`}
      {...props}
    >
      {children}
    </aside>
  );
};

export default Sidebar;