import './Input.css';

const Input = ({ label, id, type = 'text', placeholder, value, onChange, error, required = false, disabled = false, className = '', ...props }) => {
  return (
    <div className={`input-group ${className}`}>
      {label && (
        <label htmlFor={id} className="input-group__label">
          {label}
          {required && <span className="input-group__required" title="Obligatorio">*</span>}
        </label>
      )}
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        disabled={disabled}
        className={`input-group__field ${error ? 'input-group__field--error' : ''}`}
        {...props}
      />
      {error && <span className="input-group__error-message">{error}</span>}
    </div>
  );
};

export default Input;