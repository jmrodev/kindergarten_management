import './Icon.css';

const Icon = ({ src, size = 20, className = '', alt = '', hoverEffect = false, ...props }) => {
  return (
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      className={`icon ${hoverEffect ? 'icon--hover' : ''} ${className}`}
      {...props}
    />
  );
};

export default Icon;