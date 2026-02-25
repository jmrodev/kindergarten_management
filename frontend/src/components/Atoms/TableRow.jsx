import './Table.css';

const TableRow = ({ children, active = false, className = '', ...props }) => {
  return (
    <tr
      className={`table__row ${active ? 'table__row--active' : ''} ${className}`}
      {...props}
    >
      {children}
    </tr>
  );
};

export default TableRow;