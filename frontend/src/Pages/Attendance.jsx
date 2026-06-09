import useIsMobile from '../hooks/useIsMobile';
import Loading from '../components/Atoms/Loading';
import ErrorMessage from '../components/Atoms/ErrorMessage';
import DesktopAttendance from '../components/Organisms/DesktopAttendance';
import MobileAttendance from '../components/Organisms/MobileAttendance';
import AttendanceDetailModal from '../components/Molecules/AttendanceDetailModal';
import StudentHistoryModal from '../components/Molecules/StudentHistoryModal';
import { useAttendance } from '../hooks/useAttendance';
import '../components/Molecules/AttendanceDetailModal.css';

const Attendance = () => {
  const isMobile = useIsMobile();
  const {
    classrooms,
    students,
    attendanceRecords,
    selectedClassroom,
    setSelectedClassroom,
    selectedDate,
    setSelectedDate,
    reportType,
    setReportType,
    attendanceHistory,
    viewMode,
    hasChanges,
    loading,
    error,
    saving,
    detailModalOpen,
    setDetailModalOpen,
    selectedStudentForDetail,
    detailModalData,
    historyModalOpen,
    setHistoryModalOpen,
    selectedHistoryStudent,
    selectedHistoryType,
    historyRecords,
    handleSetStatus,
    handleToggleViewMode,
    handleOpenDetails,
    handleSaveDetails,
    handleShowHistory,
    handleSaveAttendance,
    loadStudentsAndAttendance
  } = useAttendance();

  if (loading) return <Loading message="Cargando asistencias..." />;
  if (error) return <ErrorMessage message={error} onRetry={loadStudentsAndAttendance} />;

  if (isMobile) {
    return (
      <MobileAttendance
        classrooms={classrooms}
        students={students}
        attendanceRecords={attendanceRecords}
        selectedClassroom={selectedClassroom}
        setSelectedClassroom={setSelectedClassroom}
        selectedDate={selectedDate}
        setSelectedDate={setSelectedDate}
        onSetStatus={handleSetStatus}
        onSave={handleSaveAttendance}
        hasChanges={hasChanges}
        saving={saving}
        viewMode={viewMode}
        onToggleViewMode={handleToggleViewMode}
      />
    );
  }

  return (
    <>
      <DesktopAttendance
        classrooms={classrooms}
        students={students}
        attendanceRecords={attendanceRecords}
        attendanceHistory={attendanceHistory}
        selectedClassroom={selectedClassroom}
        setSelectedClassroom={setSelectedClassroom}
        selectedDate={selectedDate}
        setSelectedDate={setSelectedDate}
        reportType={reportType}
        setReportType={setReportType}
        onToggleStatus={handleSetStatus}
        onSave={handleSaveAttendance}
        hasChanges={hasChanges}
        saving={saving}
        viewMode={viewMode}
        onToggleViewMode={handleToggleViewMode}
        onOpenDetails={handleOpenDetails}
        onShowHistory={handleShowHistory}
      />
      {detailModalOpen && selectedStudentForDetail && (
        <AttendanceDetailModal
          isOpen={detailModalOpen}
          onClose={() => setDetailModalOpen(false)}
          onSave={handleSaveDetails}
          student={selectedStudentForDetail}
          currentStatus={attendanceRecords[selectedStudentForDetail.id]}
          initialData={detailModalData}
          guardians={selectedStudentForDetail.guardians || []}
        />
      )}

      {historyModalOpen && selectedHistoryStudent && (
        <StudentHistoryModal
          isOpen={historyModalOpen}
          onClose={() => setHistoryModalOpen(false)}
          student={selectedHistoryStudent}
          historyType={selectedHistoryType}
          records={historyRecords}
        />
      )}
    </>
  );
};

export default Attendance;
