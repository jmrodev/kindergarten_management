import React from 'react';
import Modal from '../Atoms/Modal';
import Button from '../Atoms/Button';
import Text from '../Atoms/Text';

const ClassDeleteModal = ({ isOpen, onClose, onConfirm, className }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Confirmar Eliminación">
      <div style={{ padding: '1.5rem' }}>
        <Text variant="p">¿Está seguro que desea eliminar la sala <strong>{className}</strong>?</Text>
        <Text variant="p" color="tertiary">Esta acción no se puede deshacer.</Text>
        <div className="classes-modal__footer">
          <Button variant="secondary" onClick={onClose}>Cancelar</Button>
          <Button variant="danger" onClick={onConfirm}>Eliminar</Button>
        </div>
      </div>
    </Modal>
  );
};

export default ClassDeleteModal;
