import React from 'react';
import FormGroup from '../FormGroup';
import Input from '../../Atoms/Input';
import Text from '../../Atoms/Text';
import './WizardSteps.css';

export const StepAddress = ({ data, onChange }) => (
    <div className="wizard-step fade-in">
        <Text variant="h3" className="wizard-step__title">Domicilio y Contacto</Text>
        <div className="form-row">
            <FormGroup>
                <Input label="Calle *" name="street" value={data.street || ''} onChange={onChange} required />
            </FormGroup>
            <FormGroup>
                <Input label="Número *" name="number" value={data.number || ''} onChange={onChange} required />
            </FormGroup>
        </div>
        <div className="form-row">
            <FormGroup>
                <Input label="Ciudad" name="city" value={data.city || ''} onChange={onChange} />
            </FormGroup>
            <FormGroup>
                <Input label="Provincia" name="provincia" value={data.provincia || ''} onChange={onChange} />
            </FormGroup>
            <FormGroup>
                <Input label="CP" name="postal_code_optional" value={data.postal_code_optional || ''} onChange={onChange} placeholder="C.P." />
            </FormGroup>
        </div>
    </div>
);
