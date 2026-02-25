import './Table.css';

const TableCell = ({ children, as = null, header = false, align = 'left', className = '', ...props }) => {
  // Determine the tag: 'th' or 'td'
  const Tag = as || (header ? 'th' : 'td');

  const cellClasses = [
    header ? 'table__cell--th' : 'table__cell--td',
    `table__cell--${align}`,
    className
  ].filter(Boolean).join(' ');

  return (
    <Tag className={cellClasses} {...props}>
      {children}
    </Tag>
  );
};

export default TableCell;