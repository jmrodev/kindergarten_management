import React from 'react';
import Table from '../../Atoms/Table';
import TableRow from '../../Atoms/TableRow';
import TableCell from '../../Atoms/TableCell';
import TableHeader from '../../Atoms/TableHeader';
import TableBody from '../../Atoms/TableBody';

const AttendanceWeeklyTable = ({ students, selectedDate, attendanceHistory }) => {
    const [year, month, day] = selectedDate.split('-').map(Number);
    const d = new Date(year, month - 1, day);
    const dayOfWeek = d.getDay();
    const diffToMon = (dayOfWeek + 6) % 7;
    const monday = new Date(d);
    monday.setDate(d.getDate() - diffToMon);

    const weekDates = [];
    for (let i = 0; i < 5; i++) {
        const current = new Date(monday);
        current.setDate(monday.getDate() + i);
        weekDates.push(current);
    }

    return (
        <Table striped bordered responsive>
            <TableHeader>
                <TableRow>
                    <TableCell as="th">Alumno</TableCell>
                    {weekDates.map(date => (
                        <TableCell as="th" key={date.toISOString()} className="desktop-attendance__week-header">
                            {date.toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric' })}
                        </TableCell>
                    ))}
                </TableRow>
            </TableHeader>
            <TableBody>
                {students.map(student => {
                    const fullName = `${student.first_name} ${student.paternal_surname || ''}`.trim();
                    return (
                        <TableRow key={student.id}>
                            <TableCell>{fullName}</TableCell>
                            {weekDates.map(date => {
                                const y = date.getFullYear();
                                const m = String(date.getMonth() + 1).padStart(2, '0');
                                const d = String(date.getDate()).padStart(2, '0');
                                const dateStr = `${y}-${m}-${d}`;
                                const record = attendanceHistory.find(r =>
                                    r.student_id === student.id &&
                                    (r.date.startsWith(dateStr) || new Date(r.date).toISOString().startsWith(dateStr))
                                );
                                const status = record ? record.status : null;
                                let icon = <span className="desktop-attendance__week-icon desktop-attendance__week-icon--none" title="Sin Registro">○</span>;
                                if (status === 'presente') icon = <span className="desktop-attendance__week-icon desktop-attendance__week-icon--present" title="Presente">✓</span>;
                                if (status === 'ausente') icon = <span className="desktop-attendance__week-icon desktop-attendance__week-icon--absent" title="Ausente">✕</span>;
                                if (status === 'llegada_tarde') icon = <span className="desktop-attendance__week-icon desktop-attendance__week-icon--late" title="Llegada Tarde">⏱</span>;
                                if (status === 'retiro_anticipado') icon = <span className="desktop-attendance__week-icon desktop-attendance__week-icon--early" title="Retiro Anticipado">🏃</span>;

                                return (
                                    <TableCell key={dateStr} className="desktop-attendance__week-cell">
                                        {icon}
                                    </TableCell>
                                );
                            })}
                        </TableRow>
                    );
                })}
            </TableBody>
        </Table>
    );
};

export default AttendanceWeeklyTable;
