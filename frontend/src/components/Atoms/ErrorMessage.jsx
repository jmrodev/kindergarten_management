import './ErrorMessage.css';

const ErrorMessage = ({ message = 'Ha ocurrido un error inesperado', onRetry }) => {
  return (
    <div className="error-box">
      <div className="error-box__icon">⚠️</div>
      <p className="error-box__text">{message}</p>
      {onRetry && (
        <button className="error-box__action" onClick={onRetry}>
          Intentar de nuevo
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;
