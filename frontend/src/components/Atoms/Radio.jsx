import './Radio.css';

const Radio = ({ label, id, name, value, checked, onChange, disabled = false, required = false, className = '', ...props }) => {
  return (
    <label className={`radio ${disabled ? 'radio--disabled' : ''} ${className}`}>
      <input
        id={id}
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        required={required}
        className="radio__input"
        {...props}
      />
      <span className="radio__circle"></span>
      {label && <span className="radio__label">{label}</span>}
      {required && <span className="radio__required" title="Obligatorio">*</span>}
    </label>
  );
};

export default Radio;