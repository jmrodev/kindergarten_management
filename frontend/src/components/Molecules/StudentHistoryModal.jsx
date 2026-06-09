import React from 'react';
import Modal from '../Atoms/Modal';
import Button from '../Atoms/Button';
import Table from '../Atoms/Table';
import TableRow from '../Atoms/TableRow';
import TableCell from '../Atoms/TableCell';
import TableHeader from '../Atoms/TableHeader';
import TableBody from '../Atoms/TableBody';
import Text from '../Atoms/Text';
import './StudentHistoryModal.css';

const StudentHistoryModal = ({
    isOpen,
    onClose,
    student,
    historyType,
    records
}) => {
    if (!student) return null;

    const getTitle = () => {
        switch (historyType) {
            case 'ausente': return `Registro de Inasistencias`;
            case 'llegada_tarde': return `Registro de Llegadas Tarde`;
            case 'retiro_anticipado': return `Registro de Retiros Anticipados`;
            default: return `Historial de Asistencia`;
        }
    };

    const formatDate = (dateString) => {
        if (!dateString) return '—';
        return dateString.split('T')[0];
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={getTitle()} subtitle={`${student.first_name} ${student.paternal_surname}`} size="lg">
            <div className="student-history-modal__body">
                {records.length === 0 ? (
                    <Text variant="p" className="student-history-modal__empty">No se encontraron registros en el período seleccionado.</Text>
                ) : (
                    <Table striped bordered responsive>
                        <TableHeader>
                            <TableRow>
                                <TableCell as="th">Fecha</TableCell>
                                <TableCell as="th">Estado</TableCell>
                                <TableCell as="th">Hora</TableCell>
                                <TableCell as="th">Motivo / Notas</TableCell>
                                <TableCell as="th">Responsable</TableCell>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {records.map((rec, idx) => {
                                let time = '—';
                                let adult = '—';

                                if (rec.status === 'llegada_tarde') {
                                    time = rec.check_in_time || '—';
                                    adult = rec.check_in_adult || '—';
                                } else if (rec.status === 'retiro_anticipado') {
                                    time = rec.check_out_time || '—';
                                    adult = rec.check_out_adult || '—';
                                } else if (rec.status === 'presente') {
                                    time = rec.check_in_time || '—';
                                }

                                let statusLabel = rec.status;
                                let statusModifier = 'default';

                                if (rec.status === 'presente') { statusLabel = 'Presente'; statusModifier = 'present'; }
                                else if (rec.status === 'ausente') { statusLabel = 'Ausente'; statusModifier = 'absent'; }
                                else if (rec.status === 'llegada_tarde') { statusLabel = 'Llegada Tarde'; statusModifier = 'late'; }
                                else if (rec.status === 'retiro_anticipado') { statusLabel = 'Retiro Anticipado'; statusModifier = 'early'; }

                                return (
                                    <TableRow key={rec.id || `${rec.date}-${rec.status}-${idx}`}>
                                        <TableCell>{formatDate(rec.date)}</TableCell>
                                        <TableCell>
                                            <span className={`student-history-modal__status student-history-modal__status--${statusModifier}`}>
                                                {statusLabel}
                                            </span>
                                        </TableCell>
                                        <TableCell>{time}</TableCell>
                                        <TableCell>{rec.notes || '—'}</TableCell>
                                        <TableCell>{adult}</TableCell>
                                    </TableRow>
                                );
                            })}
                        </TableBody>
                    </Table>
                )}
            </div>

            <div className="student-history-modal__footer">
                <Button variant="secondary" onClick={onClose}>Cerrar</Button>
            </div>
        </Modal>
    );
};

export default StudentHistoryModal;
