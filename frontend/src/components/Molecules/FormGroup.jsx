import './FormGroup.css';

const FormGroup = ({ children, className = '', fullWidth = false, ...props }) => {
  return (
    <div
      className={`form-group ${fullWidth ? 'form-group--full-width' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default FormGroup;