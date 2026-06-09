import React from 'react';

const AttendanceStats = ({ students, attendanceRecords, isViewMode }) => {
    const isPresent = (st) => st === 'presente' || st === 'llegada_tarde' || st === 'retiro_anticipado';
    const presentCount = students.filter(s => isPresent(attendanceRecords[s.id])).length;
    const absentCount = students.filter(s => attendanceRecords[s.id] === 'ausente').length;
    const unregisteredCount = students.filter(s => !attendanceRecords[s.id]).length;

    const boysPresent = students.filter(s => s.gender === 'M' && isPresent(attendanceRecords[s.id])).length;
    const girlsPresent = students.filter(s => s.gender === 'F' && isPresent(attendanceRecords[s.id])).length;

    return (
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
    );
};

export default AttendanceStats;
