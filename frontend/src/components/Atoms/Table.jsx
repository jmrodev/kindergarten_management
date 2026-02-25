import './Table.css';

const Table = ({
  children,
  striped = false,
  bordered = false,
  hover = false,
  responsive = false,
  responsiveStack = false,
  className = '',
  ...props
}) => {
  const tableClasses = [
    'table',
    striped ? 'table--striped' : '',
    bordered ? 'table--bordered' : '',
    hover ? 'table--hover' : '',
    className
  ].filter(Boolean).join(' ');

  const tableElement = (
    <table className={tableClasses} {...props}>
      {children}
    </table>
  );

  if (responsive) {
    return (
      <div className={`table-container ${responsiveStack ? 'table-container--stack' : ''}`}>
        {tableElement}
      </div>
    );
  }

  return tableElement;
};

export default Table;