import React, { useState, useEffect } from 'react';
import Modal from '../Atoms/Modal';
import Text from '../Atoms/Text';
import Button from '../Atoms/Button';
import Input from '../Atoms/Input';
import Checkbox from '../Atoms/Checkbox';
import FormGroup from '../Molecules/FormGroup';
import guardianService from '../../services/guardianService';
import './GuardianEditModal.css';

const GuardianEditModal = ({ guardian, studentId, isOpen, onClose, onUpdate }) => {
    const [loading, setLoading] = useState(false);
    const [formState, setFormState] = useState({
        first_name: '',
        middle_name_optional: '',
        paternal_surname: '',
        maternal_surname: '',
        dni: '',
        phone: '',
        email_optional: '',
        relationship_type: '',
        is_primary: false,
        is_emergency: false,
        authorized_pickup: false,
        authorized_diaper_change: false,
        has_restraining_order: false,
        workplace: '',
        work_phone: '',
        notes: ''
    });

    useEffect(() => {
        if (guardian) {
            setFormState({
                first_name: guardian.first_name || '',
                middle_name_optional: guardian.middle_name_optional || '',
                paternal_surname: guardian.paternal_surname || '',
                maternal_surname: guardian.maternal_surname || '',
                dni: guardian.dni || '',
                phone: guardian.phone || '',
                email_optional: guardian.email_optional || '',
                relationship_type: guardian.relationship_type || '',
                is_primary: !!guardian.is_primary,
                is_emergency: !!guardian.is_emergency,
                authorized_pickup: !!guardian.can_pickup || !!guardian.authorized_pickup,
                authorized_diaper_change: !!guardian.can_change_diaper || !!guardian.authorized_diaper_change,
                has_restraining_order: !!guardian.has_restraining_order,
                workplace: guardian.workplace || '',
                work_phone: guardian.work_phone || '',
                notes: guardian.notes || ''
            });
        }
    }, [guardian]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormState(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSave = async () => {
        if (!guardian || !studentId) return;
        setLoading(true);
        try {
            await guardianService.update(guardian.id, {
                nombre: formState.first_name,
                segundoNombre: formState.middle_name_optional,
                apellidoPaterno: formState.paternal_surname,
                apellidoMaterno: formState.maternal_surname,
                phone: formState.phone,
                email: formState.email_optional,
                dni: formState.dni,
                workplace: formState.workplace,
                work_phone: formState.work_phone
            });

            await guardianService.updateRelation(studentId, guardian.id, {
                relationship: formState.relationship_type,
                isPrimary: formState.is_primary,
                isEmergency: formState.is_emergency,
                authorizedPickup: formState.authorized_pickup,
                authorizedDiaperChange: formState.authorized_diaper_change,
                hasRestrainingOrder: formState.has_restraining_order,
                notes: formState.notes
            });

            if (onUpdate) onUpdate();
            onClose();
        } catch (error) {
            console.error('Error updating guardian:', error);
            alert('Error al guardar los cambios: ' + (error.payload?.message || error.message));
        } finally {
            setLoading(false);
        }
    };

    if (!guardian) return null;

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Editar Responsable" size="md">
            <div style={{ padding: '0.5rem' }}>
                <Text variant="h3" className="guardian-edit-modal__section-title">
                    Datos Personales
                </Text>

                <div className="guardian-edit-modal__grid">
                    <FormGroup>
                        <Input
                            label="Nombre"
                            name="first_name"
                            value={formState.first_name}
                            onChange={handleChange}
                            required
                        />
                    </FormGroup>
                    <FormGroup>
                        <Input
                            label="Segundo Nombre"
                            name="middle_name_optional"
                            value={formState.middle_name_optional}
                            onChange={handleChange}
                        />
                    </FormGroup>
                </div>

                <div className="guardian-edit-modal__grid">
                    <FormGroup>
                        <Input
                            label="Apellido Paterno"
                            name="paternal_surname"
                            value={formState.paternal_surname}
                            onChange={handleChange}
                            required
                        />
                    </FormGroup>
                    <FormGroup>
                        <Input
                            label="Apellido Materno"
                            name="maternal_surname"
                            value={formState.maternal_surname}
                            onChange={handleChange}
                        />
                    </FormGroup>
                </div>

                <div className="guardian-edit-modal__grid">
                    <FormGroup>
                        <Input
                            label="DNI"
                            name="dni"
                            value={formState.dni}
                            onChange={handleChange}
                        />
                    </FormGroup>
                    <FormGroup>
                        <Input
                            label="Teléfono Móvil"
                            name="phone"
                            value={formState.phone}
                            onChange={handleChange}
                        />
                    </FormGroup>
                </div>

                <div className="guardian-edit-modal__grid">
                    <FormGroup>
                        <Input
                            label="Email"
                            name="email_optional"
                            type="email"
                            value={formState.email_optional}
                            onChange={handleChange}
                        />
                    </FormGroup>
                    <FormGroup>
                        <Input
                            label="Lugar de Trabajo"
                            name="workplace"
                            value={formState.workplace}
                            onChange={handleChange}
                        />
                    </FormGroup>
                </div>

                <FormGroup>
                    <Input
                        label="Teléfono Laboral"
                        name="work_phone"
                        value={formState.work_phone}
                        onChange={handleChange}
                    />
                </FormGroup>

                <Text variant="h3" className="guardian-edit-modal__section-title guardian-edit-modal__section-title--spacing">
                    Relación con el Alumno
                </Text>

                <div className="guardian-edit-modal__grid">
                    <FormGroup>
                        <Input
                            label="Vínculo / Relación"
                            name="relationship_type"
                            value={formState.relationship_type}
                            onChange={handleChange}
                            placeholder="Ej: Madre, Tío, Abuela"
                        />
                    </FormGroup>
                    <div className="guardian-edit-modal__primary-container">
                        <Checkbox
                            label="Responsable Principal"
                            name="is_primary"
                            checked={formState.is_primary}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className="guardian-edit-modal__checkbox-group">
                    <Checkbox
                        label="Autorizado a Retirar"
                        name="authorized_pickup"
                        checked={formState.authorized_pickup}
                        onChange={handleChange}
                    />
                    <Checkbox
                        label="Autorizado Pañales"
                        name="authorized_diaper_change"
                        checked={formState.authorized_diaper_change}
                        onChange={handleChange}
                    />
                    <Checkbox
                        label="Emergencia 🚨"
                        name="is_emergency"
                        checked={formState.is_emergency}
                        onChange={handleChange}
                    />
                    <Checkbox
                        label="RESTRICCIÓN ⛔"
                        name="has_restraining_order"
                        checked={formState.has_restraining_order}
                        onChange={handleChange}
                    />
                </div>

                <FormGroup>
                    <Input
                        label="Notas / Observaciones"
                        name="notes"
                        value={formState.notes}
                        onChange={handleChange}
                        placeholder="Observaciones sobre este responsable..."
                    />
                </FormGroup>

                <div className="guardian-edit-modal__footer">
                    <Button variant="secondary" onClick={onClose} disabled={loading}>
                        Cancelar
                    </Button>
                    <Button variant="primary" onClick={handleSave} disabled={loading}>
                        {loading ? 'Guardando...' : 'Guardar Cambios'}
                    </Button>
                </div>
            </div>
        </Modal>
    );
};

export default GuardianEditModal;
