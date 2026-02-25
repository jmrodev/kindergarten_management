import './Text.css';

const Text = ({ children, variant = 'p', className = '', color = '', weight = '', ...props }) => {
  const textClasses = [
    `text--${variant}`,
    color ? `text--${color}` : '',
    weight ? `text--${weight}` : '',
    className
  ].filter(Boolean).join(' ');

  switch (variant) {
    case 'h1': return <h1 className={textClasses} {...props}>{children}</h1>;
    case 'h2': return <h2 className={textClasses} {...props}>{children}</h2>;
    case 'h3': return <h3 className={textClasses} {...props}>{children}</h3>;
    case 'h4': return <h4 className={textClasses} {...props}>{children}</h4>;
    case 'h5': return <h5 className={textClasses} {...props}>{children}</h5>;
    case 'h6': return <h6 className={textClasses} {...props}>{children}</h6>;
    case 'p':
    case 'sm':
    case 'xs':
      return <p className={textClasses} {...props}>{children}</p>;
    case 'span':
      return <span className={textClasses} {...props}>{children}</span>;
    default:
      return <p className={textClasses} {...props}>{children}</p>;
  }
};

export default Text;