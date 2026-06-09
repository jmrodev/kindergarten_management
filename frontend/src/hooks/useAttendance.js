import { useState, useEffect } from 'react';
import attendanceService from '../services/attendanceService';
import api from '../utils/api';

export const useAttendance = () => {
  const [classrooms, setClassrooms] = useState([]);
  const [students, setStudents] = useState([]);
  const [attendanceRecords, setAttendanceRecords] = useState({});
  const [originalRecords, setOriginalRecords] = useState({});
  const [hasChanges, setHasChanges] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);
  const [selectedClassroom, setSelectedClassroom] = useState(null);

  const getLocalISODate = () => {
    const tzoffset = (new Date()).getTimezoneOffset() * 60000;
    return (new Date(Date.now() - tzoffset)).toISOString().split('T')[0];
  };

  const [selectedDate, setSelectedDate] = useState('');

  useEffect(() => {
    setSelectedDate(getLocalISODate());
  }, []);
  const [reportType, setReportType] = useState('daily');
  const [attendanceHistory, setAttendanceHistory] = useState([]);
  const [viewMode, setViewMode] = useState('register');

  // Modal State
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [selectedStudentForDetail, setSelectedStudentForDetail] = useState(null);
  const [detailModalData, setDetailModalData] = useState(null);

  // History Modal State
  const [historyModalOpen, setHistoryModalOpen] = useState(false);
  const [selectedHistoryStudent, setSelectedHistoryStudent] = useState(null);
  const [selectedHistoryType, setSelectedHistoryType] = useState('all');
  const [historyRecords, setHistoryRecords] = useState([]);

  useEffect(() => {
    loadClassrooms();
  }, []);

  useEffect(() => {
    if (selectedClassroom) {
      loadStudentsAndAttendance();
    }
  }, [selectedClassroom, selectedDate, reportType]);

  const loadClassrooms = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get('/api/classrooms');
      const rooms = Array.isArray(response) ? response : (response.data || []);
      setClassrooms(rooms);
      if (rooms.length > 0) {
        setSelectedClassroom(rooms[0].id);
      }
    } catch (err) {
      console.error('Error loading classrooms:', err);
      setError(err.message || 'Error al cargar salas');
    } finally {
      setLoading(false);
    }
  };

  const getDateRange = () => {
    const [year, month, day] = selectedDate.split('-').map(Number);
    const d = new Date(year, month - 1, day);

    let start, end;
    const formatLocal = (dateObj) => {
      const tzoffset = dateObj.getTimezoneOffset() * 60000;
      return (new Date(dateObj.getTime() - tzoffset)).toISOString().split('T')[0];
    };

    if (reportType === 'daily') {
      return { startDate: selectedDate, endDate: selectedDate };
    } else if (reportType === 'weekly') {
      const dayOfWeek = d.getDay();
      const diffToMon = (dayOfWeek + 6) % 7;
      const monday = new Date(d);
      monday.setDate(d.getDate() - diffToMon);
      const sunday = new Date(monday);
      sunday.setDate(monday.getDate() + 6);
      start = formatLocal(monday);
      end = formatLocal(sunday);
    } else if (reportType === 'monthly') {
      const firstDay = new Date(year, month - 1, 1);
      const lastDay = new Date(year, month, 0);
      start = formatLocal(firstDay);
      end = formatLocal(lastDay);
    } else if (reportType === 'yearly') {
      const firstDay = new Date(year, 0, 1);
      const lastDay = new Date(year, 11, 31);
      start = formatLocal(firstDay);
      end = formatLocal(lastDay);
    }

    return { startDate: start, endDate: end };
  };

  const loadStudentsAndAttendance = async () => {
    try {
      setLoading(true);
      setError(null);
      const studentsRes = await api.get(`/api/students?classroomId=${selectedClassroom}`);
      const studentsList = Array.isArray(studentsRes) ? studentsRes : (studentsRes.data || []);
      setStudents(studentsList);

      const { startDate, endDate } = getDateRange();
      const query = { classroomId: selectedClassroom };
      if (reportType === 'daily') {
        query.date = selectedDate;
      } else {
        query.startDate = startDate;
        query.endDate = endDate;
      }

      const attendanceRes = await attendanceService.getAll(query);
      const records = Array.isArray(attendanceRes) ? attendanceRes : (attendanceRes.data || []);

      if (reportType === 'daily') {
        const recordsMap = {};
        records.forEach(rec => {
          recordsMap[rec.student_id] = rec.status;
        });
        setAttendanceRecords(recordsMap);
        setOriginalRecords(recordsMap);
        setHasChanges(false);
      } else {
        setAttendanceHistory(records);
      }
    } catch (err) {
      console.error('Error loading students/attendance:', err);
      setError(err.message || 'Error al cargar alumnos y asistencia');
    } finally {
      setLoading(false);
    }
  };

  const handleSetStatus = (studentId, status) => {
    setAttendanceRecords(prev => ({
      ...prev,
      [studentId]: status
    }));
    setHasChanges(true);
  };

  const handleToggleViewMode = () => {
    if (viewMode === 'register' && hasChanges) {
      if (!confirm('Tienes cambios sin guardar. ¿Deseas descartarlos?')) {
        return;
      }
    }
    setAttendanceRecords({ ...originalRecords });
    setHasChanges(false);
    setViewMode(viewMode === 'register' ? 'view' : 'register');
  };

  const handleOpenDetails = async (student, initialStatus = null) => {
    try {
      const fullStudentRes = await api.get(`/api/students/${student.id}`);
      const fullStudent = fullStudentRes.data || fullStudentRes;
      setSelectedStudentForDetail(fullStudent);
      setDetailModalData(null);
      setDetailModalOpen(true);
      if (initialStatus) {
        handleSetStatus(student.id, initialStatus);
      }
    } catch (err) {
      console.error("Error fetching student details", err);
      alert("Error al cargar detalles del alumno");
    }
  };

  const saveSingleRecord = async (studentId, status, details) => {
    try {
      setSaving(true);
      const data = {
        student_id: studentId,
        date: selectedDate,
        status: status,
        classroom_id: selectedClassroom,
        ...details
      };
      await attendanceService.create(data);
      setAttendanceRecords(prev => ({ ...prev, [studentId]: status }));
      setOriginalRecords(prev => ({ ...prev, [studentId]: status }));
    } catch (err) {
      console.error("Error saving detail", err);
      alert("Error al guardar detalle: " + err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleSaveDetails = (studentId, status, details) => {
    handleSetStatus(studentId, status);
    saveSingleRecord(studentId, status, details);
  };

  const handleShowHistory = (student, type) => {
    setSelectedHistoryStudent(student);
    setSelectedHistoryType(type);
    const records = attendanceHistory.filter(r => {
      if (r.student_id !== student.id) return false;
      if (type === 'all') return true;
      return r.status === type;
    });
    records.sort((a, b) => new Date(b.date) - new Date(a.date));
    setHistoryRecords(records);
    setHistoryModalOpen(true);
  };

  const handleSaveAttendance = async () => {
    try {
      setSaving(true);
      setError(null);
      const promises = students.map(student => {
        const status = attendanceRecords[student.id] || 'ausente';
        return attendanceService.create({
          student_id: student.id,
          date: selectedDate,
          status: status,
          classroom_id: selectedClassroom
        });
      });
      await Promise.all(promises);
      setOriginalRecords({ ...attendanceRecords });
      setHasChanges(false);
      alert('Asistencia guardada exitosamente');
    } catch (err) {
      console.error('Error saving attendance:', err);
      setError(err.message || 'Error al guardar asistencia');
    } finally {
      setSaving(false);
    }
  };

  return {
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
  };
};
