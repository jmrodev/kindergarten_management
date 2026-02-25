import React from 'react';
import Modal from '../Atoms/Modal';
import Text from '../Atoms/Text';
import './StaffDetailModal.css';

const InfoSection = ({ title, children, className = '' }) => (
    <div className={`staff-detail-modal__section ${className}`}>
        <Text variant="h3" className="staff-detail-modal__section-title">
            {title}
        </Text>
        <div className="staff-detail-modal__info-grid">
            {children}
        </div>
    </div>
);

const InfoRow = ({ icon, label, value }) => (
    <div className="staff-detail-modal__info-row">
        <span className="staff-detail-modal__info-icon">
            {icon}
        </span>
        <div className="staff-detail-modal__info-content">
            <div className="staff-detail-modal__info-label">{label}</div>
            <div className="staff-detail-modal__info-value">{value || '—'}</div>
        </div>
    </div>
);

const StaffDetailModal = ({ staff, isOpen, onClose }) => {
    if (!staff) return null;

    const fullName = staff.name || `${staff.first_name} ${staff.middle_name_optional ? staff.middle_name_optional + ' ' : ''}${staff.paternal_surname} ${staff.maternal_surname || ''}`.trim();
    const initials = staff.first_name ? `${staff.first_name[0]}${staff.paternal_surname?.[0] || ''}` : staff.name?.substring(0, 2);

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Ficha del Personal" size="md">
            <div className="staff-detail-modal__header">
                <div className="staff-detail-modal__avatar">
                    {initials}
                </div>
                <Text variant="h2" className="staff-detail-modal__name">{fullName}</Text>
                <div className="staff-detail-modal__badges">
                    <span className="staff-detail-modal__badge staff-detail-modal__badge--role">
                        {staff.role_name}
                    </span>
                    <span className={`staff-detail-modal__badge ${staff.is_active ? 'staff-detail-modal__badge--active' : 'staff-detail-modal__badge--inactive'}`}>
                        {staff.is_active ? 'Activo' : 'Inactivo'}
                    </span>
                </div>
            </div>

            <div style={{ padding: '0 0.5rem' }}>
                <InfoSection title="Información de Contacto">
                    <div className="staff-detail-modal__info-grid--2col">
                        <InfoRow icon="📧" label="Email Principal" value={staff.email} />
                        <InfoRow icon="📞" label="Teléfono" value={staff.phone} />
                        <InfoRow icon="✉️" label="Email Secundario" value={staff.email_optional} />
                    </div>
                </InfoSection>

                <InfoSection title="Datos Laborales y Legales">
                    <div className="staff-detail-modal__info-grid--2col">
                        <InfoRow icon="🆔" label="DNI / Identificación" value={staff.dni} />
                        <InfoRow icon="🏫" label="Salón Asignado" value={staff.classroom_name || staff.classroom} />
                    </div>
                    <InfoRow icon="🔢" label="ID de Sistema" value={staff.id} />
                </InfoSection>
            </div>
        </Modal>
    );
};

export default StaffDetailModal;
