import './Table.css';

const TableBody = ({ children, className = '', ...props }) => {
  return (
    <tbody className={`table__body ${className}`} {...props}>
      {children}
    </tbody>
  );
};

export default TableBody;