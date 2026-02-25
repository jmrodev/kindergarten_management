import './Label.css';

const Label = ({ children, htmlFor, required = false, className = '', ...props }) => {
  return (
    <label htmlFor={htmlFor} className={`label ${className}`} {...props}>
      {children}
      {required && <span className="label__required" title="Obligatorio">*</span>}
    </label>
  );
};

export default Label;