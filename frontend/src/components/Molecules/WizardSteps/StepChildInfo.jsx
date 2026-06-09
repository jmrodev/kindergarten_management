import React, { useState } from 'react';
import FormGroup from '../FormGroup';
import Input from '../../Atoms/Input';
import Button from '../../Atoms/Button';
import Select from '../../Atoms/Select';
import Textarea from '../../Atoms/Textarea';
import Text from '../../Atoms/Text';
import './WizardSteps.css';

export const StepChildInfo = ({ data, onChange, onVerifyStudent, classrooms }) => {
    const derivedClassrooms = classrooms || data.classrooms || [];
    const isEditMode = !!data.id;
    const [dniVerified, setDniVerified] = useState(isEditMode);
    const [searching, setSearching] = useState(false);
    const [feedback, setFeedback] = useState({ message: '', type: '' });

    const handleDniSearch = async () => {
        setFeedback({ message: '', type: '' });
        if (!data.dni) {
            setFeedback({ message: 'Por favor ingrese el DNI para verificar.', type: 'error' });
            return;
        }

        if (!onVerifyStudent) {
            setDniVerified(true);
            return;
        }

        setSearching(true);
        try {
            const existingStudent = await onVerifyStudent(data.dni);
            if (existingStudent) {
                setFeedback({
                    message: `El alumno con DNI ${data.dni} ya está registrado (${existingStudent.first_name} ${existingStudent.paternal_surname}).`,
                    type: 'error'
                });
                setDniVerified(false);
            } else {
                setFeedback({ message: '✓ DNI disponible. Puede continuar.', type: 'success' });
                setDniVerified(true);
            }
        } catch (error) {
            console.error(error);
            setFeedback({ message: 'Error al verificar DNI. Intente nuevamente.', type: 'error' });
        } finally {
            setSearching(false);
        }
    };

    const isFieldDisabled = !isEditMode && !dniVerified;

    const today = new Date();
    const maxDate = new Date(today.getFullYear() - 2, today.getMonth(), today.getDate()).toISOString().split('T')[0];
    const minDate = new Date(today.getFullYear() - 6, today.getMonth(), today.getDate()).toISOString().split('T')[0];

    return (
        <div className="wizard-step fade-in">
            <Text variant="h3" className="wizard-step__title">Datos del Alumno</Text>

            <div className="wizard-step__verification">
                <FormGroup className="wizard-step__verification-field">
                    <Input
                        label="DNI *"
                        name="dni"
                        value={data.dni || ''}
                        onChange={(e) => {
                            onChange(e);
                            setFeedback({ message: '', type: '' });
                            setDniVerified(false);
                        }}
                        required
                        placeholder="Ingrese DNI y Click en Verificar"
                        disabled={isEditMode}
                        error={feedback.type === 'error' ? feedback.message : ''}
                    />
                    {feedback.type === 'success' && (
                        <span className="wizard-step__feedback wizard-step__feedback--success">{feedback.message}</span>
                    )}
                </FormGroup>
                {!isEditMode && (
                    <Button
                        variant="secondary"
                        onClick={handleDniSearch}
                        disabled={searching || !data.dni}
                        type="button"
                    >
                        {searching ? 'Verificando...' : 'Verificar'}
                    </Button>
                )}
            </div>

            <div className="form-row">
                <FormGroup>
                    <Input label="Nombre *" name="first_name" value={data.first_name || ''} onChange={onChange} required placeholder="Nombre del niño/a" disabled={isFieldDisabled} />
                </FormGroup>
                <FormGroup>
                    <Input label="Segundo Nombre" name="middle_name_optional" value={data.middle_name_optional || ''} onChange={onChange} disabled={isFieldDisabled} />
                </FormGroup>
            </div>

            <div className="form-row">
                <FormGroup>
                    <Input label="Tercer Nombre" name="third_name_optional" value={data.third_name_optional || ''} onChange={onChange} disabled={isFieldDisabled} />
                </FormGroup>
                <FormGroup>
                    <Input label="Apodo (Cómo lo llaman)" name="nickname_optional" value={data.nickname_optional || ''} onChange={onChange} disabled={isFieldDisabled} placeholder="Ej. Vico" />
                </FormGroup>
            </div>

            <div className="form-row">
                <FormGroup>
                    <Input label="Apellido Paterno *" name="paternal_surname" value={data.paternal_surname || ''} onChange={onChange} required disabled={isFieldDisabled} />
                </FormGroup>
                <FormGroup>
                    <Input label="Apellido Materno" name="maternal_surname" value={data.maternal_surname || ''} onChange={onChange} disabled={isFieldDisabled} />
                </FormGroup>
            </div>

            <div className="form-row">
                <FormGroup>
                    <Input
                        label="Fecha de Nacimiento * (2 a 5 años)"
                        name="birth_date"
                        type="date"
                        value={data.birth_date || ''}
                        onChange={onChange}
                        max={maxDate}
                        min={minDate}
                        required
                        disabled={isFieldDisabled}
                    />
                </FormGroup>
                <FormGroup>
                    <Select
                        label="Género *"
                        name="gender"
                        value={data.gender || ''}
                        onChange={onChange}
                        required
                        disabled={isFieldDisabled}
                        options={[
                            { value: 'M', label: 'Masculino' },
                            { value: 'F', label: 'Femenino' }
                        ]}
                    />
                </FormGroup>
            </div>

            <Text variant="h4" className="wizard-step__subtitle">Datos Académicos y Otros</Text>

            <div className="form-row">
                <FormGroup>
                    <Select
                        label="Sala"
                        name="classroom_id"
                        value={data.classroom_id || ''}
                        onChange={onChange}
                        disabled={isFieldDisabled}
                        options={derivedClassrooms.map(c => ({ value: c.id, label: c.name }))}
                    />
                </FormGroup>
                <FormGroup>
                    <Select
                        label="Turno"
                        name="shift"
                        value={data.shift || ''}
                        onChange={onChange}
                        disabled={isFieldDisabled}
                        options={[
                            { value: 'Mañana', label: 'Mañana' },
                            { value: 'Tarde', label: 'Tarde' }
                        ]}
                    />
                </FormGroup>
            </div>

            <div className="form-row">
                <FormGroup>
                    <Select
                        label="Estado de Inscripción"
                        name="status"
                        value={data.status || 'preinscripto'}
                        onChange={onChange}
                        disabled={isFieldDisabled}
                        options={[
                            { value: 'preinscripto', label: 'Preinscripto' },
                            { value: 'pendiente', label: 'Pendiente' },
                            { value: 'approved', label: 'Aprobado' },
                            { value: 'sorteo', label: 'En Sorteo' },
                            { value: 'inscripto', label: 'Inscripto' },
                            { value: 'activo', label: 'Activo' },
                            { value: 'inactivo', label: 'Inactivo' },
                            { value: 'egresado', label: 'Egresado' },
                            { value: 'rechazado', label: 'Rechazado' }
                        ]}
                    />
                </FormGroup>
                <FormGroup>
                    <label htmlFor="has_siblings" className="wizard-step__checkbox-card">
                        <input id="has_siblings" type="checkbox" name="has_siblings_in_school" checked={!!data.has_siblings_in_school} onChange={onChange} disabled={isFieldDisabled} />
                        <span>Tiene hermanos en la escuela</span>
                    </label>
                </FormGroup>
            </div>

            <FormGroup>
                <Textarea
                    label="Observaciones Generales"
                    name="observations"
                    value={data.observations || ''}
                    onChange={onChange}
                    rows="2"
                    placeholder="Observaciones administrativas o generales..."
                    disabled={isFieldDisabled}
                />
            </FormGroup>
        </div>
    );
};
