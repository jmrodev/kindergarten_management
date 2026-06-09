import React from 'react';
import Modal from '../Atoms/Modal';
import Button from '../Atoms/Button';
import Input from '../Atoms/Input';
import Select from '../Atoms/Select';
import Checkbox from '../Atoms/Checkbox';
import FormGroup from '../Molecules/FormGroup';

const StaffFormModal = ({ 
  isOpen, 
  onClose, 
  onSave, 
  currentStaff, 
  formState, 
  setFormState,
  roles, 
  availableClassrooms,
  onChange 
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={currentStaff ? "Editar Personal" : "Agregar Personal"}
      size="large"
    >
      <div style={{ padding: '0.5rem' }}>
        <div className="staff-modal__grid">
          <FormGroup>
            <Input label="Nombre *" name="first_name" value={formState.first_name} onChange={onChange} placeholder="Ej: María" required />
          </FormGroup>
          <FormGroup>
            <Input label="Segundo Nombre" name="middle_name_optional" value={formState.middle_name_optional} onChange={onChange} />
          </FormGroup>
        </div>

        <div className="staff-modal__grid">
          <FormGroup>
            <Input label="Apellido Paterno *" name="paternal_surname" value={formState.paternal_surname} onChange={onChange} placeholder="Ej: Pérez" required />
          </FormGroup>
          <FormGroup>
            <Input label="Apellido Materno" name="maternal_surname" value={formState.maternal_surname} onChange={onChange} />
          </FormGroup>
        </div>

        <div className="staff-modal__grid">
          <FormGroup>
            <Input label="DNI *" name="dni" value={formState.dni} onChange={onChange} placeholder="Ej: 12345678" required />
          </FormGroup>
          <FormGroup>
            <Input label="Teléfono" name="phone" value={formState.phone} onChange={onChange} placeholder="Ej: 221..." />
          </FormGroup>
        </div>

        <div className="staff-modal__grid">
          <FormGroup>
            <Input label="Email Access *" name="email" type="email" value={formState.email} onChange={onChange} placeholder="nombre@ejemplo.com" required />
          </FormGroup>
          <FormGroup>
            <Input label="Email Secundario" name="email_optional" type="email" value={formState.email_optional} onChange={onChange} placeholder="otro@ejemplo.com" />
          </FormGroup>
        </div>

        <div className="staff-modal__grid">
          <FormGroup>
            <Select
              label="Rol *"
              name="role_id"
              value={formState.role_id}
              onChange={onChange}
              required
              options={roles.map(r => ({ value: r.id, label: r.role_name }))}
            />
          </FormGroup>
          <FormGroup>
            <Select
              label="Salón Asignado"
              name="classroom_id"
              value={formState.classroom_id}
              onChange={onChange}
              options={availableClassrooms.map(c => ({ value: c.id, label: c.name }))}
            />
          </FormGroup>
        </div>

        <div className="staff-modal__active-banner">
          <Checkbox
            id="is_active_checkbox"
            label="Usuario con acceso activo"
            name="is_active"
            checked={formState.is_active}
            onChange={(e) => setFormState(prev => ({ ...prev, is_active: e.target.checked }))}
          />
          <span className="staff-modal__active-meta">(Permite el acceso al sistema)</span>
        </div>
      </div>

      <div className="staff-modal__footer">
        <Button variant="secondary" onClick={onClose}>Cancelar</Button>
        <Button variant="primary" onClick={onSave}>Guardar Personal</Button>
      </div>
    </Modal>
  );
};

export default StaffFormModal;
