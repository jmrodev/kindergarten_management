import React from 'react';

const AttendanceFilters = ({
    classrooms,
    selectedClassroom,
    setSelectedClassroom,
    reportType,
    setReportType,
    selectedDate,
    setSelectedDate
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

    return (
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
    );
};

export default AttendanceFilters;
