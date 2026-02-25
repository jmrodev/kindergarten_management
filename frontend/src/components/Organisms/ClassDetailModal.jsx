import React from 'react';
import Modal from '../Atoms/Modal';
import Text from '../Atoms/Text';
import './ClassDetailModal.css';

const InfoSection = ({ title, children }) => (
    <div className="class-detail-modal__section">
        <Text variant="h3" className="class-detail-modal__section-title">
            {title}
        </Text>
        <div className="class-detail-modal__info-grid">
            {children}
        </div>
    </div>
);

const InfoRow = ({ icon, label, value }) => (
    <div className="class-detail-modal__row">
        <span className="class-detail-modal__icon">
            {icon}
        </span>
        <div className="class-detail-modal__content">
            <div className="class-detail-modal__label">{label}</div>
            <div className="class-detail-modal__value">{value || '—'}</div>
        </div>
    </div>
);

const ClassDetailModal = ({ classItem, isOpen, onClose }) => {
    if (!classItem) return null;

    const teacherName = (classItem.teacher_first_name && classItem.teacher_surname)
        ? `${classItem.teacher_first_name} ${classItem.teacher_surname}`
        : 'Sin asignar';

    const academicYear = classItem.academic_year || classItem.academicYear;
    const ageGroup = classItem.age_group || classItem.ageGroup;
    const studentCount = classItem.student_count || 0;

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Detalles de la Sala" size="md">
            <div className="class-detail-modal__body">
                <header className="class-detail-modal__header">
                    <div className="class-detail-modal__icon-container">
                        🏫
                    </div>
                    <Text variant="h2" className="class-detail-modal__name">{classItem.name || 'Sala'}</Text>
                    <div className="class-detail-modal__badges">
                        <span className="class-detail-modal__badge class-detail-modal__badge--shift">
                            {classItem.shift}
                        </span>
                        <span className={`class-detail-modal__badge ${classItem.is_active ? 'class-detail-modal__badge--active' : 'class-detail-modal__badge--inactive'}`}>
                            {classItem.is_active ? 'Activa' : 'Inactiva'}
                        </span>
                    </div>
                </header>

                <div className="class-detail-modal__sections">
                    <InfoSection title="Información General">
                        <div className="class-detail-modal__info-grid--2col">
                            <InfoRow icon="📅" label="Año Académico" value={academicYear} />
                            <InfoRow icon="👥" label="Capacidad" value={`${classItem.capacity} alumnos`} />
                        </div>
                        <InfoRow icon="👶" label="Grupos de Edad" value={ageGroup} />
                    </InfoSection>

                    <InfoSection title="Asignación y Estado">
                        <InfoRow icon="👨‍🏫" label="Maestro Responsable" value={teacherName} />
                        <InfoRow icon="📊" label="Ocupación Actual" value={`${studentCount} alumnos inscritos`} />
                    </InfoSection>
                </div>
            </div>
        </Modal>
    );
};

export default ClassDetailModal;
