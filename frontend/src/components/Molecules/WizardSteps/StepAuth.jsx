import React from 'react';
import FormGroup from '../FormGroup';
import Text from '../../Atoms/Text';
import './WizardSteps.css';

export const StepAuth = ({ data, onChange }) => (
    <div className="wizard-step fade-in">
        <Text variant="h3" className="wizard-step__title">Autorizaciones</Text>
        <Text variant="p" className="wizard-step__description">Por favor marque las casillas para autorizar:</Text>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
            <FormGroup>
                <label htmlFor="photo_auth" className="wizard-step__checkbox-card">
                    <input id="photo_auth" type="checkbox" name="photo_authorization" checked={!!data.photo_authorization} onChange={onChange} />
                    <div>
                        <strong>Uso de Imagen:</strong>
                        <Text variant="sm" color="tertiary" style={{ display: 'block', marginTop: '0.25rem' }}>
                            Autorizo a la institución a tomar y utilizar fotografías de mi hijo/a para fines institucionales y educativos.
                        </Text>
                    </div>
                </label>
            </FormGroup>

            <FormGroup>
                <label htmlFor="trip_auth" className="wizard-step__checkbox-card">
                    <input id="trip_auth" type="checkbox" name="trip_authorization" checked={!!data.trip_authorization} onChange={onChange} />
                    <div>
                        <strong>Paseos:</strong>
                        <Text variant="sm" color="tertiary" style={{ display: 'block', marginTop: '0.25rem' }}>
                            Autorizo a mi hijo/a a participar en paseos y excursiones organizadas por la institución.
                        </Text>
                    </div>
                </label>
            </FormGroup>

            <FormGroup>
                <label htmlFor="medical_auth" className="wizard-step__checkbox-card">
                    <input id="medical_auth" type="checkbox" name="medical_attention_authorization" checked={!!data.medical_attention_authorization} onChange={onChange} />
                    <div>
                        <strong>Atención Médica:</strong>
                        <Text variant="sm" color="tertiary" style={{ display: 'block', marginTop: '0.25rem' }}>
                            Autorizo a la institución a solicitar atención médica de urgencia en caso de ser necesario.
                        </Text>
                    </div>
                </label>
            </FormGroup>
        </div>
    </div>
);
