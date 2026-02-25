import { useEffect } from 'react';
import './Modal.css';

let openModalsCount = 0;

const Modal = ({ isOpen, onClose, title, children, size = 'md', className = '' }) => {
  useEffect(() => {
    if (isOpen) {
      openModalsCount++;
      document.body.style.overflow = 'hidden';
      return () => {
        openModalsCount--;
        if (openModalsCount === 0) {
          document.body.style.overflow = 'unset';
        }
      };
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="modal" onClick={handleBackdropClick}>
      <div
        className={`modal__dialog modal__dialog--${size} ${className}`}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <header className="modal__header">
          <h2 className="modal__title">{title}</h2>
          <button className="modal__close" onClick={onClose} aria-label="Cerrar modal">
            ✕
          </button>
        </header>
        <div className="modal__body">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;