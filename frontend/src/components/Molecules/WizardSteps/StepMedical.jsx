import React, { useState } from 'react';
import FormGroup from '../FormGroup';
import Input from '../../Atoms/Input';
import Button from '../../Atoms/Button';
import Select from '../../Atoms/Select';
import Textarea from '../../Atoms/Textarea';
import Text from '../../Atoms/Text';
import './WizardSteps.css';

export const StepMedical = ({ data, onChange, healthInsurances = [], pediatricians = [] }) => {
    const [showNewInsuranceInput, setShowNewInsuranceInput] = useState(false);
    const [showNewPediatricianInput, setShowNewPediatricianInput] = useState(false);

    const handleInsuranceChange = (e) => {
        const value = e.target.value;
        if (value === '___NEW___') {
            setShowNewInsuranceInput(true);
            onChange({ target: { name: 'health_insurance', value: '' } });
        } else {
            setShowNewInsuranceInput(false);
            onChange(e);
        }
    };

    const handlePediatricianChange = (e) => {
        const value = e.target.value;
        if (value === '___NEW___') {
            setShowNewPediatricianInput(true);
            onChange({ target: { name: 'pediatrician_name', value: '' } });
            onChange({ target: { name: 'pediatrician_phone', value: '' } });
        } else {
            setShowNewPediatricianInput(false);
            const ped = pediatricians.find(p => p.full_name === value);
            onChange({ target: { name: 'pediatrician_name', value: value } });
            if (ped) {
                onChange({ target: { name: 'pediatrician_phone', value: ped.phone || '' } });
            }
        }
    };

    return (
        <div className="wizard-step fade-in">
            <Text variant="h3" className="wizard-step__title">Información de Salud</Text>

            <div className="form-row">
                <FormGroup>
                    <Select
                        label="Grupo Sanguíneo"
                        name="blood_type"
                        value={data.blood_type || ''}
                        onChange={onChange}
                        options={[
                            { value: 'A+', label: 'A+' },
                            { value: 'A-', label: 'A-' },
                            { value: 'B+', label: 'B+' },
                            { value: 'B-', label: 'B-' },
                            { value: 'AB+', label: 'AB+' },
                            { value: 'AB-', label: 'AB-' },
                            { value: 'O+', label: 'O+' },
                            { value: 'O-', label: 'O-' },
                            { value: 'No informado', label: 'No informado' }
                        ]}
                    />
                </FormGroup>
                <FormGroup>
                    {!showNewInsuranceInput ? (
                        <Select
                            label="Obra Social"
                            name="health_insurance"
                            value={data.health_insurance || ''}
                            onChange={handleInsuranceChange}
                            options={[
                                ...healthInsurances.map(hi => ({ value: hi.name, label: hi.name })),
                                { value: '___NEW___', label: '+ Agregar Nueva...' }
                            ]}
                        />
                    ) : (
                        <div className="wizard-step__row">
                            <Input
                                label="Obra Social"
                                name="health_insurance"
                                value={data.health_insurance || ''}
                                onChange={onChange}
                                placeholder="Escriba el nombre..."
                                autoFocus
                            />
                            <Button
                                variant="secondary"
                                size="small"
                                onClick={() => {
                                    setShowNewInsuranceInput(false);
                                    onChange({ target: { name: 'health_insurance', value: '' } });
                                }}
                                type="button"
                                style={{ marginBottom: '0.25rem' }}
                            >
                                Lista
                            </Button>
                        </div>
                    )}
                </FormGroup>
            </div>

            <FormGroup>
                <Input
                    label="Número de Afiliado"
                    name="affiliate_number"
                    value={data.affiliate_number || ''}
                    onChange={onChange}
                    placeholder="N° de carnet/afiliado..."
                />
            </FormGroup>

            <FormGroup>
                <Textarea label="Alergias" name="allergies" value={data.allergies || ''} onChange={onChange} rows="2" placeholder="Describa alergias..." />
            </FormGroup>

            <FormGroup>
                <Textarea label="Medicaciones" name="medications" value={data.medications || ''} onChange={onChange} rows="2" placeholder="Medicamentos que toma regularmente..." />
            </FormGroup>

            <FormGroup>
                <Textarea label="Necesidades Especiales" name="special_needs" value={data.special_needs || ''} onChange={onChange} rows="2" placeholder="Requerimientos especiales, dietas, etc..." />
            </FormGroup>

            <div className="form-row">
                <FormGroup>
                    <Select
                        label="Estado de Vacunación"
                        name="vaccination_status"
                        value={data.vaccination_status || 'no_informado'}
                        onChange={onChange}
                        options={[
                            { value: 'no_informado', label: 'No informado' },
                            { value: 'completo', label: 'Completo' },
                            { value: 'incompleto', label: 'Incompleto' },
                            { value: 'pendiente', label: 'Pendiente' }
                        ]}
                    />
                </FormGroup>
                <FormGroup>
                    <Input label="Observaciones Médicas" name="medical_observations" value={data.medical_observations || ''} onChange={onChange} />
                </FormGroup>
            </div>

            <div className="form-row">
                <FormGroup>
                    {!showNewPediatricianInput ? (
                        <Select
                            label="Pediatra"
                            name="pediatrician_name"
                            value={data.pediatrician_name || ''}
                            onChange={handlePediatricianChange}
                            options={[
                                ...pediatricians.map(p => ({ value: p.full_name, label: p.full_name })),
                                { value: '___NEW___', label: '+ Agregar Nuevo...' }
                            ]}
                        />
                    ) : (
                        <div className="wizard-step__row">
                            <Input
                                label="Pediatra"
                                name="pediatrician_name"
                                value={data.pediatrician_name || ''}
                                onChange={onChange}
                                placeholder="Nombre del pediatra..."
                                autoFocus
                            />
                            <Button
                                variant="secondary"
                                size="small"
                                onClick={() => {
                                    setShowNewPediatricianInput(false);
                                    onChange({ target: { name: 'pediatrician_name', value: '' } });
                                }}
                                type="button"
                                style={{ marginBottom: '0.25rem' }}
                            >
                                Lista
                            </Button>
                        </div>
                    )}
                </FormGroup>
                <FormGroup>
                    <Input
                        label="Tel. Pediatra"
                        name="pediatrician_phone"
                        value={data.pediatrician_phone || ''}
                        onChange={onChange}
                        disabled={!showNewPediatricianInput && !!data.pediatrician_name}
                    />
                </FormGroup>
            </div>
        </div>
    );
};
