import './Loading.css';

const Loading = ({ message = 'Cargando contenido...' }) => {
  return (
    <div className="loader">
      <div className="loader__spinner"></div>
      {message && <p className="loader__message">{message}</p>}
    </div>
  );
};

export default Loading;
