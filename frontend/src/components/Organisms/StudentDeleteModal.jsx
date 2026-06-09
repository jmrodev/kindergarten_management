import React from 'react';
import Modal from '../Atoms/Modal';
import Button from '../Atoms/Button';

const StudentDeleteModal = ({ isOpen, onClose, onConfirm }) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Confirmar Eliminación"
    >
      <div style={{ padding: '20px' }}>
        <p>¿Está seguro que desea eliminar este estudiante? Esta acción no se puede deshacer.</p>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
          <Button variant="secondary" onClick={onClose}>Cancelar</Button>
          <Button variant="danger" onClick={onConfirm}>Eliminar</Button>
        </div>
      </div>
    </Modal>
  );
};

export default StudentDeleteModal;
