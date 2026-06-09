import React from 'react';
import Table from '../../Atoms/Table';
import TableHeader from '../../Atoms/TableHeader';
import TableBody from '../../Atoms/TableBody';
import TableRow from '../../Atoms/TableRow';
import TableCell from '../../Atoms/TableCell';

const AttendanceSummary = ({ students, attendanceHistory, onShowHistory }) => {
    const studentStats = students.map(student => {
        const studentRecords = attendanceHistory.filter(r => r.student_id === student.id);
        const present = studentRecords.filter(r => r.status === 'presente' || r.status === 'llegada_tarde' || r.status === 'retiro_anticipado').length;
        const absent = studentRecords.filter(r => r.status === 'ausente').length;
        const lates = studentRecords.filter(r => r.status === 'llegada_tarde').length;
        const early = studentRecords.filter(r => r.status === 'retiro_anticipado').length;

        const total = present + absent;
        const percentage = total > 0 ? Math.round((present / total) * 100) : 0;
        return { ...student, present, absent, lates, early, percentage };
    });

    const topAbsent = [...studentStats].sort((a, b) => b.absent - a.absent).slice(0, 3).filter(s => s.absent > 0);
    const topLates = [...studentStats].sort((a, b) => b.lates - a.lates).slice(0, 3).filter(s => s.lates > 0);
    const topEarly = [...studentStats].sort((a, b) => b.early - a.early).slice(0, 3).filter(s => s.early > 0);

    return (
        <>
            <div className="desktop-attendance__warnings">
                <div className="desktop-attendance__warning-card desktop-attendance__warning-card--absent">
                    <h4 className="desktop-attendance__warning-title desktop-attendance__warning-title--absent">Mayores Inasistencias</h4>
                    {topAbsent.length > 0 ? (
                        <ul className="desktop-attendance__warning-list">
                            {topAbsent.map(s => (
                                <li
                                    key={s.id}
                                    className="desktop-attendance__warning-item desktop-attendance__warning-item--absent"
                                    onClick={() => onShowHistory(s, 'ausente')}
                                >
                                    <strong>{s.first_name} {s.paternal_surname}</strong>: {s.absent} faltas
                                </li>
                            ))}
                        </ul>
                    ) : <span className="desktop-attendance__no-warnings">Sin faltas registradas</span>}
                </div>

                <div className="desktop-attendance__warning-card desktop-attendance__warning-card--lates">
                    <h4 className="desktop-attendance__warning-title desktop-attendance__warning-title--lates">Llegadas Tarde</h4>
                    {topLates.length > 0 ? (
                        <ul className="desktop-attendance__warning-list">
                            {topLates.map(s => (
                                <li
                                    key={s.id}
                                    className="desktop-attendance__warning-item desktop-attendance__warning-item--lates"
                                    onClick={() => onShowHistory(s, 'llegada_tarde')}
                                >
                                    <strong>{s.first_name} {s.paternal_surname}</strong>: {s.lates} registros
                                </li>
                            ))}
                        </ul>
                    ) : <span className="desktop-attendance__no-warnings">Sin llegadas tarde</span>}
                </div>

                <div className="desktop-attendance__warning-card desktop-attendance__warning-card--early">
                    <h4 className="desktop-attendance__warning-title desktop-attendance__warning-title--early">Retiros Anticipados</h4>
                    {topEarly.length > 0 ? (
                        <ul className="desktop-attendance__warning-list">
                            {topEarly.map(s => (
                                <li
                                    key={s.id}
                                    className="desktop-attendance__warning-item desktop-attendance__warning-item--early"
                                    onClick={() => onShowHistory(s, 'retiro_anticipado')}
                                >
                                    <strong>{s.first_name} {s.paternal_surname}</strong>: {s.early} registros
                                </li>
                            ))}
                        </ul>
                    ) : <span className="desktop-attendance__no-warnings">Sin retiros anticipados</span>}
                </div>
            </div>

            <Table striped bordered responsive>
                <TableHeader>
                    <TableRow>
                        <TableCell as="th">Alumno</TableCell>
                        <TableCell as="th">Presentes</TableCell>
                        <TableCell as="th">Ausentes</TableCell>
                        <TableCell as="th">Tardanzas</TableCell>
                        <TableCell as="th">Retiros Ant.</TableCell>
                        <TableCell as="th">% Asistencia</TableCell>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {studentStats.map(student => (
                        <TableRow
                            key={student.id}
                            className="desktop-attendance__summary-row"
                            onClick={() => onShowHistory(student, 'all')}
                        >
                            <TableCell>{`${student.first_name} ${student.paternal_surname}`}</TableCell>
                            <TableCell>{student.present}</TableCell>
                            <TableCell>{student.absent}</TableCell>
                            <TableCell>{student.lates}</TableCell>
                            <TableCell>{student.early}</TableCell>
                            <TableCell>
                                <span className={`desktop-attendance__percentage ${student.percentage < 75 ? 'desktop-attendance__percentage--low' : 'desktop-attendance__percentage--high'}`}>
                                    {student.percentage}%
                                </span>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </>
    );
};

export default AttendanceSummary;
