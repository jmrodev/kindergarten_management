import React from 'react';
import Modal from '../Atoms/Modal';
import Card from '../Atoms/Card';
import Text from '../Atoms/Text';
import Table from '../Atoms/Table';
import TableBody from '../Atoms/TableBody';
import TableRow from '../Atoms/TableRow';
import TableCell from '../Atoms/TableCell';
import './GuardianDetailModal.css';

const InfoSection = ({ title, children }) => (
    <div className="guardian-detail-modal__section">
        <Text variant="h3" className="guardian-detail-modal__section-title">
            {title}
        </Text>
        <div className="guardian-detail-modal__info-grid">
            {children}
        </div>
    </div>
);

const InfoRow = ({ icon, label, value }) => (
    <div className="guardian-detail-modal__row">
        <span className="guardian-detail-modal__icon">
            {icon}
        </span>
        <div className="guardian-detail-modal__content">
            <div className="guardian-detail-modal__label">{label}</div>
            <div className="guardian-detail-modal__value">{value || '—'}</div>
        </div>
    </div>
);

const GuardianDetailModal = ({ guardian, isOpen, onClose }) => {
    if (!guardian) return null;

    const fullName = `${guardian.first_name} ${guardian.paternal_surname} ${guardian.maternal_surname || ''}`.trim();
    const addressDetails = [guardian.address_street, guardian.address_number].filter(Boolean).join(' ');
    const location = [guardian.address_city, guardian.address_provincia].filter(Boolean).join(', ');
    const fullAddress = [addressDetails, location].filter(Boolean).join(' - ');

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Detalle Responsable" size="md">
            <div className="guardian-detail-modal__body">
                <header className="guardian-detail-modal__header">
                    <div className="guardian-detail-modal__avatar">
                        👤
                    </div>
                    <Text variant="h2" className="guardian-detail-modal__name">{fullName}</Text>
                    <div className="guardian-detail-modal__badges">
                        <span className="guardian-detail-modal__badge guardian-detail-modal__badge--role">
                            {guardian.relationship_type}
                        </span>
                        {!!guardian.is_primary && <span className="guardian-detail-modal__badge guardian-detail-modal__badge--primary">Principal</span>}
                    </div>
                </header>

                <div className="guardian-detail-modal__sections">
                    <InfoSection title="Información de Contacto">
                        <div className="guardian-detail-modal__grid-2col">
                            <InfoRow icon="📞" label="Teléfono" value={guardian.phone} />
                            <InfoRow icon="📧" label="Email" value={guardian.email_optional} />
                        </div>
                        <InfoRow icon="🆔" label="DNI" value={guardian.dni} />
                        <InfoRow icon="🏠" label="Dirección" value={fullAddress} />
                    </InfoSection>

                    <InfoSection title="Información Laboral">
                        <InfoRow icon="🏢" label="Lugar de Trabajo" value={guardian.workplace} />
                        <InfoRow icon="☎️" label="Teléfono Laboral" value={guardian.work_phone} />
                    </InfoSection>

                    <InfoSection title="Permisos Especiales">
                        <div className="guardian-detail-modal__badge-container">
                            {!!guardian.is_emergency && <span className="guardian-detail-modal__badge guardian-detail-modal__badge--emergency">Emergencia</span>}
                            {!!guardian.can_pickup && <span className="guardian-detail-modal__badge guardian-detail-modal__badge--success">Retira</span>}
                            {!!guardian.can_change_diaper && <span className="guardian-detail-modal__badge guardian-detail-modal__badge--info">Pañales</span>}
                            {!!guardian.has_restraining_order && <span className="guardian-detail-modal__badge guardian-detail-modal__badge--error">Restricción</span>}
                        </div>
                    </InfoSection>
                </div>
            </div>
        </Modal>
    );
};

export default GuardianDetailModal;
