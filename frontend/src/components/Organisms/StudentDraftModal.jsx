import React from 'react';
import Modal from '../Atoms/Modal';
import Button from '../Atoms/Button';

const StudentDraftModal = ({ isOpen, onClose, onDiscard, onRecover }) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Recuperar Borrador"
    >
      <div style={{ padding: '20px' }}>
        <p>Existe un borrador de estudiante no guardado. ¿Desea recuperarlo o empezar de nuevo?</p>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
          <Button variant="secondary" onClick={onDiscard}>Empezar de Nuevo</Button>
          <Button variant="primary" onClick={onRecover}>Recuperar Borrador</Button>
        </div>
      </div>
    </Modal>
  );
};

export default StudentDraftModal;
