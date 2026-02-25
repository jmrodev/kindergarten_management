import './Textarea.css';

const Textarea = ({ label, id, placeholder, value, onChange, error, required = false, disabled = false, rows = 3, className = '', ...props }) => {
  return (
    <div className={`textarea-group ${className}`}>
      {label && (
        <label htmlFor={id} className="textarea-group__label">
          {label}
          {required && <span className="textarea-group__required" title="Obligatorio">*</span>}
        </label>
      )}
      <textarea
        id={id}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        disabled={disabled}
        rows={rows}
        className={`textarea-group__field ${error ? 'textarea-group__field--error' : ''}`}
        {...props}
      />
      {error && <span className="textarea-group__error-message">{error}</span>}
    </div>
  );
};

export default Textarea;