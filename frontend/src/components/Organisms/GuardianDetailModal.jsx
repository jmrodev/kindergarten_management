import React from 'react';
import Modal from '../Atoms/Modal';
import Card from '../Atoms/Card';
import Text from '../Atoms/Text';
import Table from '../Atoms/Table';
import TableBody from '../Atoms/TableBody';
import TableRow from '../Atoms/TableRow';
import TableCell from '../Atoms/TableCell';
import './GuardianDetailModal.css';

const FieldRow = ({ label, value }) => (
    <TableRow>
        <TableCell as="th" className="guardian-detail-modal__field-label">{label}</TableCell>
        <TableCell className="guardian-detail-modal__field-value">{value ?? '—'}</TableCell>
    </TableRow>
);

const GuardianDetailModal = ({ guardian, isOpen, onClose }) => {
    if (!guardian) return null;

    const fullName = `${guardian.first_name} ${guardian.paternal_surname} ${guardian.maternal_surname || ''}`.trim();
    const addressDetails = [guardian.address_street, guardian.address_number].filter(Boolean).join(' ');
    const location = [guardian.address_city, guardian.address_provincia].filter(Boolean).join(', ');
    const fullAddress = [addressDetails, location].filter(Boolean).join(' - ');

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Detalle Responsable" size="md">
            <Card className="guardian-detail-modal">
                <div className="card-content">
                    <Text variant="h2" className="guardian-detail-modal__title">{fullName}</Text>

                    <Table bordered responsive>
                        <TableBody>
                            <FieldRow label="Relación" value={guardian.relationship_type} />
                            <FieldRow label="DNI" value={guardian.dni} />
                            <FieldRow label="Teléfono" value={guardian.phone} />
                            <FieldRow label="Email" value={guardian.email_optional} />
                            <FieldRow label="Dirección" value={fullAddress} />
                            <FieldRow label="Código Postal" value={guardian.address_postal_code} />
                            <FieldRow label="Lugar de Trabajo" value={guardian.workplace} />
                            <FieldRow label="Teléfono Laboral" value={guardian.work_phone} />
                        </TableBody>
                    </Table>

                    <Text variant="h3" className="guardian-detail-modal__section-title">Permisos y Roles</Text>
                    <div className="guardian-detail-modal__badge-container">
                        {!!guardian.is_primary && <span className="guardian-detail-modal__badge guardian-detail-modal__badge--primary">Tutor Principal</span>}
                        {!!guardian.is_emergency && <span className="guardian-detail-modal__badge guardian-detail-modal__badge--emergency">Emergencia</span>}
                        {!!guardian.can_pickup && <span className="guardian-detail-modal__badge guardian-detail-modal__badge--success">Retira</span>}
                        {!!guardian.can_change_diaper && <span className="guardian-detail-modal__badge guardian-detail-modal__badge--info">Pañales</span>}
                        {!!guardian.has_restraining_order && <span className="guardian-detail-modal__badge guardian-detail-modal__badge--error">Restricción</span>}
                    </div>
                </div>
            </Card>
        </Modal>
    );
};

export default GuardianDetailModal;
