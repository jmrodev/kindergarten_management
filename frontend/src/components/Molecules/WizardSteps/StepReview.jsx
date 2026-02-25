import React from 'react';
import Text from '../../Atoms/Text';
import './WizardSteps.css';

export const StepReview = ({ data }) => (
    <div className="wizard-step fade-in">
        <Text variant="h3" className="wizard-step__title">Revisión Final</Text>
        <Text variant="p">Por favor verifique que los datos sean correctos antes de enviar.</Text>

        <div className="wizard-step__review">
            <div className="wizard-step__review-item">
                <span className="wizard-step__review-label">Alumno:</span>
                <span className="wizard-step__review-value">{data.first_name} {data.paternal_surname}</span>
            </div>

            <div className="wizard-step__review-item">
                <span className="wizard-step__review-label">DNI:</span>
                <span className="wizard-step__review-value">{data.dni}</span>
            </div>

            <div className="wizard-step__review-item">
                <span className="wizard-step__review-label">Estado e Información Académica:</span>
                <span className="wizard-step__review-value">
                    {data.status} | <strong>Sala:</strong> {data.classroom_id ? 'Seleccionada' : 'No asignada'} | <strong>Turno:</strong> {data.shift || 'No asignado'}
                </span>
            </div>

            <div className="wizard-step__review-item">
                <span className="wizard-step__review-label">Domicilio:</span>
                <span className="wizard-step__review-value">
                    {data.street} {data.number}, {data.city} ({data.postal_code_optional}) - {data.provincia}
                </span>
            </div>

            <div className="wizard-step__review-item">
                <span className="wizard-step__review-label">Salud:</span>
                <span className="wizard-step__review-value">
                    {data.health_insurance || 'No informa'} — Vacunación: {data.vaccination_status || 'No informado'}
                </span>
            </div>

            {data.medications && (
                <div className="wizard-step__review-item">
                    <span className="wizard-step__review-label">Medicaciones:</span>
                    <span className="wizard-step__review-value">{data.medications}</span>
                </div>
            )}

            {data.special_needs && (
                <div className="wizard-step__review-item">
                    <span className="wizard-step__review-label">Necesidades Especiales:</span>
                    <span className="wizard-step__review-value">{data.special_needs}</span>
                </div>
            )}

            <div className="wizard-step__divider" />

            <Text variant="h4" className="wizard-step__subtitle" style={{ marginTop: 0 }}>Responsables:</Text>
            {data.guardians && data.guardians.map((g, i) => {
                const isIncomplete = !g.first_name || !g.paternal_surname || !g.dni;
                return (
                    <div key={i} className={`wizard-step__review-guardian ${isIncomplete ? 'wizard-step__review-guardian--error' : ''}`}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span className="wizard-step__review-value">
                                <strong>{g.first_name || '—'} {g.paternal_surname || '—'}</strong> ({g.relationship || 'Sin relación'})
                            </span>
                            {isIncomplete && <span className="wizard-step__error-text">DATOS REQUERIDOS FALTANTES</span>}
                        </div>
                        <Text variant="xs" color="tertiary" style={{ display: 'block', marginTop: '0.25rem' }}>Tel: {g.phone || 'No informa'}</Text>

                        <div className="wizard-step__review-badges">
                            {g.is_primary && <span className="wizard-step__review-badge wizard-step__review-badge--primary">Tutor</span>}
                            {g.is_emergency && <span className="wizard-step__review-badge wizard-step__review-badge--warning">Emergencia</span>}
                            {g.can_pickup && <span className="wizard-step__review-badge wizard-step__review-badge--success">Retira</span>}
                            {g.has_restraining_order && <span className="wizard-step__review-badge wizard-step__review-badge--danger">Restricción</span>}
                            {g.can_change_diaper && <span className="wizard-step__review-badge wizard-step__review-badge--info">Pañales</span>}
                        </div>
                    </div>
                );
            })}

            <div className="wizard-step__divider" />

            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <span className="wizard-step__review-label" style={{ marginBottom: 0 }}>Autorizaciones:</span>
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                    {data.photo_authorization && <span style={{ color: 'var(--success-600)', fontWeight: 700, fontSize: '0.8125rem' }}>Fotos ✓</span>}
                    {data.trip_authorization && <span style={{ color: 'var(--success-600)', fontWeight: 700, fontSize: '0.8125rem' }}>Paseos ✓</span>}
                    {data.medical_attention_authorization && <span style={{ color: 'var(--success-600)', fontWeight: 700, fontSize: '0.8125rem' }}>Médico ✓</span>}
                </div>
            </div>
        </div>
    </div>
);
