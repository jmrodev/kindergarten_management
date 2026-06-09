import React, { useState, useEffect } from 'react';
import Modal from '../Atoms/Modal';
import Text from '../Atoms/Text';
import Table from '../Atoms/Table';
import TableHeader from '../Atoms/TableHeader';
import TableBody from '../Atoms/TableBody';
import TableRow from '../Atoms/TableRow';
import TableCell from '../Atoms/TableCell';
import Button from '../Atoms/Button';
import GuardianDetailModal from './GuardianDetailModal';
import GuardianEditModal from './GuardianEditModal';
import studentsService from '../../services/studentsService';
import './StudentDetailModal.css';

const InfoSection = ({ title, children }) => (
    <div className="student-detail-modal__section">
        <Text variant="h3" className="student-detail-modal__section-title">
            {title}
        </Text>
        <div className="student-detail-modal__info-grid">
            {children}
        </div>
    </div>
);

const InfoRow = ({ icon, label, value }) => (
    <div className="student-detail-modal__row">
        <span className="student-detail-modal__icon">
            {icon}
        </span>
        <div className="student-detail-modal__content">
            <div className="student-detail-modal__label">{label}</div>
            <div className="student-detail-modal__value">{value || '—'}</div>
        </div>
    </div>
);

const StudentDetailModal = ({ student, isOpen, onClose }) => {
    const [selectedGuardian, setSelectedGuardian] = useState(null);
    const [editingGuardian, setEditingGuardian] = useState(null);
    const [localStudent, setLocalStudent] = useState(student);

    useEffect(() => {
        setLocalStudent(student);
    }, [student]);

    const handleGuardianUpdate = async () => {
        try {
            const updated = await studentsService.getById(student.id);
            const fullData = Array.isArray(updated) ? (updated[0] || student) : (updated.data || updated || student);
            setLocalStudent(fullData);
        } catch (error) {
            console.error('Error refreshing student after guardian update:', error);
        }
    };

    if (!localStudent) return null;
    const currentStudent = localStudent;
    const fullName = [
        currentStudent.first_name,
        currentStudent.middle_name_optional,
        currentStudent.third_name_optional,
        currentStudent.paternal_surname,
        currentStudent.maternal_surname
    ].filter(Boolean).join(' ');

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Ficha del Alumno" size="lg">
            <div className="student-detail-modal__body">
                <header className="student-detail-modal__header">
                    <div className="student-detail-modal__avatar">
                        👶
                    </div>
                    <Text variant="h2" className="student-detail-modal__name">{fullName}</Text>
                    <div className="student-detail-modal__badges">
                        <span className="student-detail-modal__badge student-detail-modal__badge--classroom">
                            {currentStudent.classroom_name || 'Sin Sala'}
                        </span>
                        <span className="student-detail-modal__badge student-detail-modal__badge--shift">
                            {currentStudent.shift || '—'}
                        </span>
                    </div>
                    {student.nickname_optional && (
                        <Text variant="p" className="student-detail-modal__nickname">
                            "{student.nickname_optional}"
                        </Text>
                    )}
                </header>

                <div className="student-detail-modal__sections-grid">
                    <InfoSection title="Información General">
                        <div className="student-detail-modal__2col">
                            <InfoRow icon="🆔" label="DNI" value={currentStudent.dni} />
                            <InfoRow icon="📅" label="Nacimiento" value={currentStudent.birth_date} />
                        </div>
                        <div className="student-detail-modal__2col">
                            <InfoRow icon="🩸" label="Grupo Sanguíneo" value={currentStudent.blood_type} />
                            <InfoRow icon="🏥" label="Obra Social" value={currentStudent.health_insurance} />
                        </div>
                    </InfoSection>

                    <InfoSection title="Dirección y Residencia">
                        <InfoRow
                            icon="🏠"
                            label="Domicilio"
                            value={`${currentStudent.address?.street || ''} ${currentStudent.address?.number || ''}, ${currentStudent.address?.city || ''}`}
                        />
                    </InfoSection>

                    <InfoSection title="Información Médica">
                        <InfoRow icon="⚠️" label="Alergias / Medicaciones" value={`${currentStudent.allergies || 'Ninguna'} / ${currentStudent.medications || 'Ninguna'}`} />
                        <InfoRow icon="👩‍⚕️" label="Pediatra" value={`${currentStudent.pediatrician_name || ''} ${currentStudent.pediatrician_phone ? '(' + currentStudent.pediatrician_phone + ')' : ''}`} />
                    </InfoSection>
                </div>

                {currentStudent.guardians && currentStudent.guardians.length > 0 && (
                    <div className="student-detail-modal__guardians-section">
                        <Text variant="h3" className="student-detail-modal__section-title">Responsables Autorizados</Text>
                        <Table bordered responsive hover compact className="student-detail-modal__guardian-table">
                            <TableHeader>
                                <TableRow>
                                    <TableCell as="th">Nombre</TableCell>
                                    <TableCell as="th">Relación & Permisos</TableCell>
                                    <TableCell as="th" className="student-detail-modal__actions-header">Acciones</TableCell>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {currentStudent.guardians.map((guardian, index) => (
                                    <TableRow key={index} onClick={() => setSelectedGuardian(guardian)} className="student-detail-modal__guardian-row">
                                        <TableCell>
                                            <strong>{`${guardian.first_name} ${guardian.paternal_surname}`}</strong>
                                        </TableCell>
                                        <TableCell>
                                            <div className="student-detail-modal__badge-container">
                                                <span className="student-detail-modal__relation-badge">{guardian.relationship_type}</span>
                                                {!!guardian.is_primary && <span className="student-detail-modal__badge student-detail-modal__badge--primary">Principal</span>}
                                                {!!guardian.is_emergency && <span className="student-detail-modal__badge student-detail-modal__badge--emergency">Emergencia</span>}
                                                {!!guardian.can_pickup && <span className="student-detail-modal__badge student-detail-modal__badge--pickup">Retira</span>}
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <div className="student-detail-modal__actions">
                                                <Button
                                                    variant="secondary"
                                                    size="small"
                                                    onClick={(e) => { e.stopPropagation(); setEditingGuardian(guardian); }}
                                                    className="student-detail-modal__edit-btn"
                                                >
                                                    Editar
                                                </Button>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                )}
            </div>


            <GuardianDetailModal
                guardian={selectedGuardian}
                isOpen={!!selectedGuardian}
                onClose={() => setSelectedGuardian(null)}
            />

            <GuardianEditModal
                guardian={editingGuardian}
                studentId={currentStudent.id}
                isOpen={!!editingGuardian}
                onClose={() => setEditingGuardian(null)}
                onUpdate={handleGuardianUpdate}
            />
        </Modal>
    );
};

export default StudentDetailModal;
