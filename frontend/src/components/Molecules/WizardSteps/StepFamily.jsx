import React, { useState, useEffect } from 'react';
import FormGroup from '../FormGroup';
import Input from '../../Atoms/Input';
import Button from '../../Atoms/Button';
import Select from '../../Atoms/Select';
import Text from '../../Atoms/Text';
import './WizardSteps.css';

export const StepFamily = ({ data, onChange, onAddGuardian, onRemoveGuardian, onVerifyGuardian }) => {
    const [newGuardian, setNewGuardian] = useState({
        first_name: '', paternal_surname: '', dni: '', relationship: '',
        phone: '', email: '', is_primary: false, is_emergency: false,
        can_pickup: false, has_restraining_order: false, can_change_diaper: false
    });

    const [dniVerified, setDniVerified] = useState(false);
    const [isVerifying, setIsVerifying] = useState(false);
    const [feedback, setFeedback] = useState({ message: '', type: '' });

    useEffect(() => {
        const handleAutoSave = () => {
            const firstName = (newGuardian.first_name || '').trim();
            const lastName = (newGuardian.paternal_surname || '').trim();
            const dni = (newGuardian.dni || '').trim();
            const relationship = (newGuardian.relationship || '').trim();
            const phone = (newGuardian.phone || '').trim();

            if (firstName && lastName && dni && relationship && phone) {
                onAddGuardian(newGuardian);
                setNewGuardian({
                    first_name: '', paternal_surname: '', dni: '', relationship: '',
                    phone: '', email: '', is_primary: false, is_emergency: false,
                    can_pickup: false, has_restraining_order: false, can_change_diaper: false
                });
                setDniVerified(false);
                setFeedback({ message: 'Responsable guardado automáticamente', type: 'success' });
                setTimeout(() => setFeedback({ message: '', type: '' }), 2000);
            }
        };

        window.addEventListener('autoSaveGuardian', handleAutoSave);
        return () => window.removeEventListener('autoSaveGuardian', handleAutoSave);
    }, [newGuardian, data.guardians, onAddGuardian]);

    const handleAdd = () => {
        const firstName = (newGuardian.first_name || '').trim();
        const lastName = (newGuardian.paternal_surname || '').trim();
        const dni = (newGuardian.dni || '').trim();
        const relationship = (newGuardian.relationship || '').trim();
        const phone = (newGuardian.phone || '').trim();

        if (!firstName || !lastName || !dni || !relationship || !phone) {
            alert('Por favor complete todos los campos obligatorios (*) del responsable.');
            return;
        }
        onAddGuardian(newGuardian);
        setNewGuardian({
            first_name: '', paternal_surname: '', dni: '', relationship: '',
            phone: '', email: '', is_primary: false, is_emergency: false,
            can_pickup: false, has_restraining_order: false, can_change_diaper: false
        });
        setDniVerified(false);
        setFeedback({ message: '', type: '' });
    };

    const handleLocalChange = (e) => {
        const { name, value, type, checked } = e.target;
        if (name === 'dni') {
            setDniVerified(false);
            setFeedback({ message: '', type: '' });
        }
        setNewGuardian(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleDniSearch = async () => {
        setFeedback({ message: '', type: '' });
        if (!newGuardian.dni) {
            setFeedback({ message: 'Por favor ingrese un DNI.', type: 'error' });
            return;
        }

        if (!onVerifyGuardian) {
            setDniVerified(true);
            return;
        }

        setIsVerifying(true);
        try {
            const found = await onVerifyGuardian(newGuardian.dni);
            if (found) {
                setNewGuardian(prev => ({
                    ...prev,
                    first_name: found.first_name || '',
                    paternal_surname: found.paternal_surname || '',
                    phone: found.phone || '',
                    email: found.email_optional || '',
                    relationship: '',
                    is_primary: false,
                    is_emergency: false,
                    can_pickup: false,
                    has_restraining_order: false,
                    can_change_diaper: false
                }));
                setFeedback({ message: `Responsable encontrado: ${found.first_name} ${found.paternal_surname}.`, type: 'success' });
            } else {
                setFeedback({ message: 'No encontrado. Puede registrar los datos.', type: 'info' });
            }
            setDniVerified(true);
        } catch (error) {
            console.error(error);
            setFeedback({ message: 'Error en búsqueda. Intente nuevamente.', type: 'error' });
        } finally {
            setIsVerifying(false);
        }
    };

    const isFieldDisabled = !dniVerified;

    return (
        <div className="wizard-step fade-in">
            <Text variant="h3" className="wizard-step__title">Responsables y Contactos</Text>
            <Text variant="p" className="wizard-step__description">
                Agregue a los padres, tutores y personas autorizadas.
            </Text>

            <div className="wizard-step__divider" />

            <Text variant="h4" className="wizard-step__subtitle">Agregar Nueva Persona</Text>

            <div className="wizard-step__verification">
                <FormGroup className="wizard-step__verification-field">
                    <Input
                        label="Buscar por DNI *"
                        name="dni"
                        value={newGuardian.dni}
                        onChange={updateGuardianFields}
                        placeholder="Ingrese DNI y presione Buscar"
                        error={feedback.type === 'error' ? feedback.message : ''}
                    />
                    {(feedback.type === 'success' || feedback.type === 'info') && (
                        <span className={`wizard-step__feedback wizard-step__feedback--${feedback.type}`}>{feedback.message}</span>
                    )}
                </FormGroup>
                <Button variant="secondary" onClick={searchGuardianByDni} type="button" disabled={isVerifying}>
                    {isVerifying ? 'Buscando...' : 'Buscar'}
                </Button>
            </div>

            <div className="form-row">
                <FormGroup>
                    <Input label="Nombre *" name="first_name" value={newGuardian.first_name} onChange={updateGuardianFields} disabled={isFieldDisabled} />
                </FormGroup>
                <FormGroup>
                    <Input label="Apellido *" name="paternal_surname" value={newGuardian.paternal_surname} onChange={updateGuardianFields} disabled={isFieldDisabled} />
                </FormGroup>
            </div>

            <div className="form-row">
                <FormGroup>
                    <Select
                        label="Relación *"
                        name="relationship"
                        value={newGuardian.relationship}
                        onChange={updateGuardianFields}
                        disabled={isFieldDisabled}
                        options={[
                            { value: 'Madre', label: 'Madre' },
                            { value: 'Padre', label: 'Padre' },
                            { value: 'Tutor', label: 'Tutor' },
                            { value: 'Abuelo/a', label: 'Abuelo/a' },
                            { value: 'Tio/a', label: 'Tío/a' },
                            { value: 'Vecino', label: 'Vecino' },
                            { value: 'Otro', label: 'Otro' }
                        ]}
                    />
                </FormGroup>
                <FormGroup>
                    <Input label="Teléfono *" name="phone" value={newGuardian.phone} onChange={updateGuardianFields} disabled={isFieldDisabled} />
                </FormGroup>
            </div>

            <FormGroup>
                <Input label="Email" name="email" value={newGuardian.email} onChange={updateGuardianFields} type="email" disabled={isFieldDisabled} />
            </FormGroup>

            <FormGroup fullWidth>
                <Text variant="h5" weight="bold" style={{ marginBottom: '1rem' }}>Roles y Permisos:</Text>
                <div className="wizard-step__grid">
                    <label className="wizard-step__checkbox-card">
                        <input type="checkbox" name="is_primary" checked={newGuardian.is_primary} onChange={updateGuardianFields} />
                        <div>
                            <strong>Tutor Principal</strong>
                            <Text variant="xs" color="tertiary" style={{ display: 'block' }}>Responsable Legal</Text>
                        </div>
                    </label>
                    <label className="wizard-step__checkbox-card">
                        <input type="checkbox" name="is_emergency" checked={newGuardian.is_emergency} onChange={updateGuardianFields} />
                        <div>
                            <strong>Emergencia</strong>
                            <Text variant="xs" color="tertiary" style={{ display: 'block' }}>Contacto Primario</Text>
                        </div>
                    </label>
                    <label className="wizard-step__checkbox-card">
                        <input type="checkbox" name="can_pickup" checked={newGuardian.can_pickup} onChange={updateGuardianFields} />
                        <div>
                            <strong>Retiro</strong>
                            <Text variant="xs" color="tertiary" style={{ display: 'block' }}>Autorizado a Retirar</Text>
                        </div>
                    </label>
                    <label className="wizard-step__checkbox-card">
                        <input type="checkbox" name="can_change_diaper" checked={newGuardian.can_change_diaper} onChange={updateGuardianFields} />
                        <div>
                            <strong>Pañales</strong>
                            <Text variant="xs" color="tertiary" style={{ display: 'block' }}>Cambio permitido</Text>
                        </div>
                    </label>
                    <label className="wizard-step__checkbox-card">
                        <input type="checkbox" name="has_restraining_order" checked={newGuardian.has_restraining_order} onChange={updateGuardianFields} />
                        <div>
                            <strong>Restricción</strong>
                            <Text variant="xs" color="danger" style={{ display: 'block' }}>No contactar / Judicial</Text>
                        </div>
                    </label>
                </div>
            </FormGroup>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '2rem' }}>
                <Button variant="secondary" onClick={handleAdd} disabled={isFieldDisabled}>
                    {(data.guardians && data.guardians.length > 0) ? '+ Agregar Otra Persona' : 'Agregar Responsable'}
                </Button>
            </div>

            {data.guardians && data.guardians.length > 0 && (
                <div className="wizard-step__guardian-list">
                    <Text variant="h4" className="wizard-step__subtitle">Personas Agregadas ({data.guardians.length})</Text>
                    {data.guardians.map((g, index) => (
                        <div key={index} className="wizard-step__guardian-item">
                            <div className="wizard-step__guardian-content">
                                <strong>{g.first_name} {g.paternal_surname}</strong>
                                <div className="wizard-step__guardian-meta">
                                    <span>{g.relationship}</span>
                                    <span>DNI: {g.dni}</span>
                                    <span>Tel: {g.phone}</span>
                                    {g.is_primary && <span className="wizard-step__badge wizard-step__badge--primary">Principal</span>}
                                    {g.is_emergency && <span className="wizard-step__badge wizard-step__badge--danger">Emergencia</span>}
                                </div>
                            </div>
                            <Button variant="danger" size="small" onClick={() => onRemoveGuardian(index)}>Eliminar</Button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};
 )}
        </div>
    );
};
