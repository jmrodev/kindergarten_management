import './Select.css';

const Select = ({ label, id, options = [], value, onChange, error, required = false, disabled = false, placeholder, className = '', ...props }) => {
  return (
    <div className={`select-group ${className}`}>
      {label && (
        <label htmlFor={id} className="select-group__label">
          {label}
          {required && <span className="select-group__required" title="Obligatorio">*</span>}
        </label>
      )}
      <select
        id={id}
        value={value}
        onChange={onChange}
        required={required}
        disabled={disabled}
        className={`select-group__field ${error ? 'select-group__field--error' : ''}`}
        {...props}
      >
        {placeholder && <option value="" disabled>{placeholder}</option>}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <span className="select-group__error-message">{error}</span>}
    </div>
  );
};

export default Select;