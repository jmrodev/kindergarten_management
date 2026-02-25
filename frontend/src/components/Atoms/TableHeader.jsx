import './Table.css';

const TableHeader = ({ children, className = '', ...props }) => {
  return (
    <thead className={`table__header ${className}`} {...props}>
      {children}
    </thead>
  );
};

export default TableHeader;