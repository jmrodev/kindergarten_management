import './Checkbox.css';

const Checkbox = ({ label, id, checked, onChange, disabled = false, required = false, className = '', ...props }) => {
  return (
    <label className={`checkbox ${disabled ? 'checkbox--disabled' : ''} ${className}`}>
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        required={required}
        className="checkbox__input"
        {...props}
      />
      <span className="checkbox__box"></span>
      {label && <span className="checkbox__label">{label}</span>}
      {required && <span className="checkbox__required" title="Obligatorio">*</span>}
    </label>
  );
};

export default Checkbox;