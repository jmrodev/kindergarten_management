import './LoginForm.css';

const LoginForm = ({ onSubmit, error, children, className = '', ...props }) => {
  return (
    <form className={`login-form ${className}`} onSubmit={onSubmit} {...props}>
      {error && <div className="login-form__error">{error}</div>}
      {children}
    </form>
  );
};

export default LoginForm;