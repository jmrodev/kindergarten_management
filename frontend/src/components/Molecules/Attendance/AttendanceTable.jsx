import React from 'react';
import Table from '../../Atoms/Table';
import TableRow from '../../Atoms/TableRow';
import TableCell from '../../Atoms/TableCell';
import TableHeader from '../../Atoms/TableHeader';
import TableBody from '../../Atoms/TableBody';
import Button from '../../Atoms/Button';

const AttendanceTable = ({
    students,
    attendanceRecords,
    isViewMode,
    onToggleStatus,
    onOpenDetails
}) => {
    return (
        <Table striped bordered responsive>
            <TableHeader>
                <TableRow>
                    <TableCell as="th">Alumno</TableCell>
                    <TableCell as="th">DNI</TableCell>
                    <TableCell as="th">Género</TableCell>
                    <TableCell as="th">Estado</TableCell>
                    {!isViewMode && <TableCell as="th">Acción</TableCell>}
                </TableRow>
            </TableHeader>
            <TableBody>
                {students.map(student => {
                    const status = attendanceRecords[student.id];
                    const fullName = `${student.first_name} ${student.paternal_surname || ''} ${student.maternal_surname || ''}`.trim();

                    let statusLabel = 'Sin Registro';
                    let statusModifier = 'none';

                    if (status === 'presente') { statusLabel = 'Presente'; statusModifier = 'present'; }
                    else if (status === 'ausente') { statusLabel = 'Ausente'; statusModifier = 'absent'; }
                    else if (status === 'llegada_tarde') { statusLabel = 'Llegada Tarde'; statusModifier = 'late'; }
                    else if (status === 'retiro_anticipado') { statusLabel = 'Retiro Anticipado'; statusModifier = 'early'; }

                    return (
                        <TableRow key={student.id}>
                            <TableCell>{fullName}</TableCell>
                            <TableCell>{student.dni || '—'}</TableCell>
                            <TableCell>{student.gender === 'M' ? 'Varón' : student.gender === 'F' ? 'Mujer' : '—'}</TableCell>
                            <TableCell>
                                <span className={`desktop-attendance__status-badge desktop-attendance__status-badge--${statusModifier} ${isViewMode ? 'desktop-attendance__status-badge--view-mode' : ''}`}>
                                    {statusLabel}
                                </span>
                            </TableCell>
                            {!isViewMode && (
                                <TableCell>
                                    <div className="desktop-attendance__item-actions">
                                        <Button
                                            variant={status === 'presente' ? 'danger' : 'success'}
                                            size="small"
                                            onClick={() => onToggleStatus(student.id, status === 'presente' ? 'ausente' : 'presente')}
                                            title={status === 'presente' ? 'Marcar Ausente' : 'Marcar Presente'}
                                            className="desktop-attendance__action-btn"
                                        >
                                            {status === 'presente' ? 'Ausente' : 'Presente'}
                                        </Button>

                                        <Button
                                            variant="secondary"
                                            size="small"
                                            onClick={() => onOpenDetails(student, null)}
                                            title="Fuera de Horario (Tarde/Retiro)"
                                        >
                                            Editar
                                        </Button>
                                    </div>
                                </TableCell>
                            )}
                        </TableRow>
                    );
                })}
            </TableBody>
        </Table>
    );
};

export default AttendanceTable;
