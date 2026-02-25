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

const FieldRow = ({ label, value }) => (
    <TableRow>
        <TableCell as="th" className="student-detail-modal__field-label">{label}</TableCell>
        <TableCell className="student-detail-modal__field-value">{value ?? '—'}</TableCell>
    </TableRow>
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
            <div className="student-detail-modal__content">
                <header className="student-detail-modal__header">
                    <Text variant="h2" className="student-detail-modal__title">{fullName}</Text>
                    {student.nickname_optional && (
                        <Text variant="p" className="student-detail-modal__nickname">
                            "{student.nickname_optional}"
                        </Text>
                    )}
                </header>

                <div className="student-detail-modal__grid">
                    <div className="student-detail-modal__main-info">
                        <Text variant="h3" className="student-detail-modal__section-title">Información General</Text>
                        <Table bordered responsive compact className="student-detail-modal__table">
                            <TableBody>
                                <FieldRow label="DNI" value={currentStudent.dni} />
                                <FieldRow label="Nacimiento" value={currentStudent.birth_date} />
                                <FieldRow label="Estado" value={currentStudent.status} />
                                <FieldRow label="Sala" value={currentStudent.classroom_name} />
                                <FieldRow label="Turno" value={currentStudent.shift} />
                                <FieldRow label="Grupo Sanguíneo" value={currentStudent.blood_type} />
                                <FieldRow label="Obra Social" value={currentStudent.health_insurance} />
                            </TableBody>
                        </Table>
                    </div>

                    <div className="student-detail-modal__address-info">
                        <Text variant="h3" className="student-detail-modal__section-title">Dirección</Text>
                        <Table bordered responsive compact className="student-detail-modal__table">
                            <TableBody>
                                <FieldRow label="Calle" value={currentStudent.address?.street} />
                                <FieldRow label="Número" value={currentStudent.address?.number} />
                                <FieldRow label="Ciudad" value={currentStudent.address?.city} />
                                <FieldRow label="CP" value={currentStudent.address?.postal_code_optional} />
                            </TableBody>
                        </Table>
                    </div>
                </div>

                <div className="student-detail-modal__medical-info">
                    <Text variant="h3" className="student-detail-modal__section-title">Información Médica</Text>
                    <Table bordered responsive compact className="student-detail-modal__table">
                        <TableBody>
                            <FieldRow label="Alergias" value={currentStudent.allergies} />
                            <FieldRow label="Medicaciones" value={currentStudent.medications} />
                            <FieldRow label="Necesidades Especiales" value={currentStudent.special_needs} />
                            <FieldRow label="Pediatra" value={`${currentStudent.pediatrician_name || ''} ${currentStudent.pediatrician_phone ? '(' + currentStudent.pediatrician_phone + ')' : ''}`} />
                        </TableBody>
                    </Table>
                </div>

                {currentStudent.guardians && currentStudent.guardians.length > 0 && (
                    <div className="student-detail-modal__guardians-section">
                        <Text variant="h3" className="student-detail-modal__section-title">Responsables y Contactos</Text>
                        <Table bordered responsive hover className="student-detail-modal__guardian-table">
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
