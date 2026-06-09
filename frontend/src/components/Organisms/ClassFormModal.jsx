import React from 'react';
import Modal from '../Atoms/Modal';
import Button from '../Atoms/Button';
import Input from '../Atoms/Input';
import Select from '../Atoms/Select';
import Checkbox from '../Atoms/Checkbox';
import FormGroup from '../Molecules/FormGroup';
import Text from '../Atoms/Text';

const AGE_GROUP_OPTIONS = [
  { value: 'Sala de 2 años', label: 'Sala de 2 años' },
  { value: 'Sala de 3 años', label: 'Sala de 3 años' },
  { value: 'Sala de 4 años', label: 'Sala de 4 años' },
  { value: 'Sala de 5 años', label: 'Sala de 5 años' }
];

const ClassFormModal = ({ 
  isOpen, 
  onClose, 
  onSave, 
  currentClass, 
  formState, 
  teachers, 
  onChange, 
  onAgeGroupChange 
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={currentClass ? "Editar Sala" : "Nueva Sala"}
      size="large"
    >
      <div style={{ padding: '0.5rem' }}>
        <div className="classes-modal__grid">
          <FormGroup>
            <Input label="Nombre de la Sala *" name="name" value={formState.name} onChange={onChange} placeholder="Ej: Sala Azul" required />
          </FormGroup>
          <FormGroup>
            <Input label="Capacidad Máxima" name="capacity" type="number" value={formState.capacity} onChange={onChange} placeholder="0" />
          </FormGroup>
        </div>

        <div className="classes-modal__grid">
          <FormGroup>
            <Select label="Turno" name="shift" value={formState.shift} onChange={onChange} options={[
              { value: 'Mañana', label: 'Mañana' },
              { value: 'Tarde', label: 'Tarde' },
              { value: 'Completo', label: 'Completo' }
            ]} />
          </FormGroup>
          <FormGroup>
            <Input label="Año Académico" name="academic_year" type="number" value={formState.academic_year} onChange={onChange} required />
          </FormGroup>
        </div>

        <FormGroup>
          <Select
            label="Maestro/a Asignado/a"
            name="maestroId"
            value={formState.maestroId}
            onChange={onChange}
            options={teachers.map(teacher => ({ value: teacher.id, label: `${teacher.first_name} ${teacher.paternal_surname}` }))}
          />
        </FormGroup>

        <FormGroup>
          <Text variant="sm" weight="bold" style={{ display: 'block', marginBottom: '0.75rem' }}>Grupos de Edad / Referencia</Text>
          <div className="classes-modal__age-groups">
            {AGE_GROUP_OPTIONS.map(option => (
              <Checkbox
                key={option.value}
                label={option.label}
                checked={(formState.age_group || '').split(', ').includes(option.value)}
                onChange={(e) => onAgeGroupChange(option.value, e.target.checked)}
              />
            ))}
          </div>
        </FormGroup>

        <div className="classes-modal__active-banner">
          <Checkbox label="Sala Activa (visible en el sistema)" name="is_active" checked={formState.is_active} onChange={onChange} />
        </div>
      </div>

      <div className="classes-modal__footer">
        <Button variant="secondary" onClick={onClose}>Cancelar</Button>
        <Button variant="primary" onClick={onSave}>Guardar Sala</Button>
      </div>
    </Modal>
  );
};

export default ClassFormModal;
