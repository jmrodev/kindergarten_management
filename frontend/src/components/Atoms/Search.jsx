import './Search.css';

const Search = ({ placeholder = 'Buscar...', value, onChange, onSearch, className = '', ...props }) => {
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && onSearch) {
      onSearch(value);
    }
  };

  return (
    <div className={`search ${className}`}>
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onKeyPress={handleKeyPress}
        className="search__input"
        {...props}
      />
      <button
        className="search__button"
        onClick={() => onSearch && onSearch(value)}
        aria-label="Ejecutar búsqueda"
      >
        🔍
      </button>
    </div>
  );
};

export default Search;