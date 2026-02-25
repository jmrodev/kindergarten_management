import React from 'react';
import Card from '../Atoms/Card';
import Text from '../Atoms/Text';
import Button from '../Atoms/Button';
import Table from '../Atoms/Table';
import TableRow from '../Atoms/TableRow';
import TableCell from '../Atoms/TableCell';
import TableHeader from '../Atoms/TableHeader';
import TableBody from '../Atoms/TableBody';
import './DesktopAttendance.css';

const DesktopAttendance = ({
    classrooms,
    students,
    attendanceRecords,
    attendanceHistory,
    selectedClassroom,
    setSelectedClassroom,
    selectedDate,
    setSelectedDate,
    reportType,
    setReportType,
    onToggleStatus,
    onSave,
    hasChanges,
    saving,
    viewMode,
    onToggleViewMode,
    onOpenDetails,
    onShowHistory
}) => {

    const renderDatePicker = () => {
        if (reportType === 'yearly') {
            const currentYear = new Date().getFullYear();
            const years = [currentYear - 1, currentYear, currentYear + 1];
            return (
                <select
                    value={selectedDate.substring(0, 4)}
                    onChange={(e) => setSelectedDate(`${e.target.value}-01-01`)}
                    className="select-field desktop-attendance__year-picker"
                >
                    {years.map(y => <option key={y} value={y}>{y}</option>)}
                </select>
            );
        }
        if (reportType === 'monthly') {
            return (
                <input
                    type="month"
                    value={selectedDate.substring(0, 7)}
                    onChange={(e) => setSelectedDate(`${e.target.value}-01`)}
                    className="input-field desktop-attendance__date-picker"
                />
            );
        }
        return (
            <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="input-field desktop-attendance__date-picker"
            />
        );
    };

    const renderDailyView = () => {
        const isPresent = (st) => st === 'presente' || st === 'llegada_tarde' || st === 'retiro_anticipado';
        const presentCount = students.filter(s => isPresent(attendanceRecords[s.id])).length;
        const absentCount = students.filter(s => attendanceRecords[s.id] === 'ausente').length;
        const unregisteredCount = students.filter(s => !attendanceRecords[s.id]).length;

        const boysPresent = students.filter(s => s.gender === 'M' && isPresent(attendanceRecords[s.id])).length;
        const girlsPresent = students.filter(s => s.gender === 'F' && isPresent(attendanceRecords[s.id])).length;

        const isViewMode = viewMode === 'view';

        return (
            <>
                <div className="desktop-attendance__stats">
                    <div className="desktop-attendance__stat-card desktop-attendance__stat-card--present">
                        <div className="desktop-attendance__stat-value desktop-attendance__stat-value--present">{presentCount}</div>
                        <div className="desktop-attendance__stat-label desktop-attendance__stat-label--present">Presentes</div>
                    </div>
                    <div className="desktop-attendance__stat-card desktop-attendance__stat-card--absent">
                        <div className="desktop-attendance__stat-value desktop-attendance__stat-value--absent">{absentCount}</div>
                        <div className="desktop-attendance__stat-label desktop-attendance__stat-label--absent">Ausentes</div>
                    </div>
                    {!isViewMode && (
                        <div className="desktop-attendance__stat-card desktop-attendance__stat-card--unregistered">
                            <div className="desktop-attendance__stat-value desktop-attendance__stat-value--unregistered">{unregisteredCount}</div>
                            <div className="desktop-attendance__stat-label desktop-attendance__stat-label--unregistered">Sin Registro</div>
                        </div>
                    )}
                    <div className="desktop-attendance__stat-card desktop-attendance__stat-card--boys">
                        <div className="desktop-attendance__stat-value desktop-attendance__stat-value--boys">{boysPresent}</div>
                        <div className="desktop-attendance__stat-label desktop-attendance__stat-label--boys">Nenes Presentes</div>
                    </div>
                    <div className="desktop-attendance__stat-card desktop-attendance__stat-card--girls">
                        <div className="desktop-attendance__stat-value desktop-attendance__stat-value--girls">{girlsPresent}</div>
                        <div className="desktop-attendance__stat-label desktop-attendance__stat-label--girls">Nenas Presentes</div>
                    </div>
                </div>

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
                </Table >
            </>
        );
    };

    const renderWeeklyView = () => {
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

    const renderSummaryView = () => {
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

    return (
        <Card>
            <div className="desktop-attendance__header">
                <Text variant="h1">Asistencia</Text>

                <div className="desktop-attendance__actions">
                    <Button
                        variant={viewMode === 'register' && reportType === 'daily' ? 'secondary' : 'primary'}
                        onClick={() => {
                            if (reportType !== 'daily' || viewMode === 'view') {
                                setReportType('daily');
                                if (viewMode !== 'register') onToggleViewMode();
                            } else {
                                onToggleViewMode();
                            }
                        }}
                    >
                        {viewMode === 'register' && reportType === 'daily' ? 'Ver Registradas' : 'Registrar Asistencia'}
                    </Button>
                    {viewMode === 'register' && reportType === 'daily' && (
                        <Button
                            variant="primary"
                            onClick={onSave}
                            disabled={!hasChanges || saving}
                        >
                            {saving ? 'Guardando...' : 'Guardar Todo'}
                        </Button>
                    )}
                </div>
            </div>

            <div className="desktop-attendance__controls">
                <div className="desktop-attendance__filters">
                    <select
                        value={selectedClassroom || ''}
                        onChange={(e) => setSelectedClassroom(Number(e.target.value))}
                        className="select-field"
                    >
                        {classrooms.map(room => (
                            <option key={room.id} value={room.id}>{room.name || `Sala ${room.id}`}</option>
                        ))}
                    </select>

                    <select
                        value={reportType}
                        onChange={(e) => setReportType(e.target.value)}
                        className="select-field"
                    >
                        <option value="daily">Diaria</option>
                        <option value="weekly">Semanal</option>
                        <option value="monthly">Mensual</option>
                        <option value="yearly">Anual</option>
                    </select>

                    {renderDatePicker()}
                </div>
            </div>

            <div className="desktop-attendance__content">
                {reportType === 'daily' && renderDailyView()}
                {reportType === 'weekly' && renderWeeklyView()}
                {(reportType === 'monthly' || reportType === 'yearly') && renderSummaryView()}
            </div>
        </Card>
    );
};

export default DesktopAttendance;
