import React from 'react';
import Card from '../Atoms/Card';
import AttendanceHeader from '../Molecules/Attendance/AttendanceHeader';
import AttendanceFilters from '../Molecules/Attendance/AttendanceFilters';
import AttendanceStats from '../Molecules/Attendance/AttendanceStats';
import AttendanceTable from '../Molecules/Attendance/AttendanceTable';
import AttendanceWeeklyTable from '../Molecules/Attendance/AttendanceWeeklyTable';
import AttendanceSummary from '../Molecules/Attendance/AttendanceSummary';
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

    const isViewMode = viewMode === 'view';

    return (
        <Card>
            <AttendanceHeader
                viewMode={viewMode}
                reportType={reportType}
                onToggleViewMode={onToggleViewMode}
                onSave={onSave}
                hasChanges={hasChanges}
                saving={saving}
                setReportType={setReportType}
            />

            <AttendanceFilters
                classrooms={classrooms}
                selectedClassroom={selectedClassroom}
                setSelectedClassroom={setSelectedClassroom}
                reportType={reportType}
                setReportType={setReportType}
                selectedDate={selectedDate}
                setSelectedDate={setSelectedDate}
            />

            <div className="desktop-attendance__content">
                {reportType === 'daily' && (
                    <>
                        <AttendanceStats
                            students={students}
                            attendanceRecords={attendanceRecords}
                            isViewMode={isViewMode}
                        />
                        <AttendanceTable
                            students={students}
                            attendanceRecords={attendanceRecords}
                            isViewMode={isViewMode}
                            onToggleStatus={onToggleStatus}
                            onOpenDetails={onOpenDetails}
                        />
                    </>
                )}
                {reportType === 'weekly' && (
                    <AttendanceWeeklyTable
                        students={students}
                        selectedDate={selectedDate}
                        attendanceHistory={attendanceHistory}
                    />
                )}
                {(reportType === 'monthly' || reportType === 'yearly') && (
                    <AttendanceSummary
                        students={students}
                        attendanceHistory={attendanceHistory}
                        onShowHistory={onShowHistory}
                    />
                )}
            </div>
        </Card>
    );
};

export default DesktopAttendance;
