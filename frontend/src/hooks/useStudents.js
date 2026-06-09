import { useState, useEffect } from 'react';
import studentsService from '../services/studentsService';

export const useStudents = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Pagination State
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [limit] = useState(10);
  const [statusFilter, setStatusFilter] = useState('');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [currentStudent, setCurrentStudent] = useState(null);
  const [detailStudent, setDetailStudent] = useState(null);
  const [wizardSavingStatus, setWizardSavingStatus] = useState('saved');
  const [isRecoveryModalOpen, setIsRecoveryModalOpen] = useState(false);

  const [draftData, setDraftData] = useState(null);
  const [isFetchingDetails, setIsFetchingDetails] = useState(false);

  const initialFormState = {
    first_name: '',
    middle_name_optional: '',
    third_name_optional: '',
    paternal_surname: '',
    maternal_surname: '',
    nickname_optional: '',
    dni: '',
    birth_date: '',
    status: 'activo',
    street: '',
    number: '',
    city: '',
    provincia: '',
    postal_code_optional: '',
    blood_type: '',
    health_insurance: '',
    allergies: '',
    medications: '',
    special_needs: '',
    medical_observations: '',
    pediatrician_name: '',
    pediatrician_phone: '',
    photo_authorization: false,
    trip_authorization: false,
    medical_attention_authorization: false,
    guardians: []
  };

  const [wizardData, setWizardData] = useState(initialFormState);

  useEffect(() => {
    loadStudents();
  }, [page, statusFilter]);

  const loadStudents = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await studentsService.getAll({ page, limit, status: statusFilter });

      if (response.data && response.meta) {
        setStudents(response.data);
        setTotalPages(response.meta.totalPages);
      } else {
        setStudents(Array.isArray(response) ? response : (response.data || []));
      }
    } catch (err) {
      console.error('Error loading students:', err);
      setError(err.message || 'Error al cargar estudiantes');
    } finally {
      setLoading(false);
    }
  };

  const normalizeText = (text) => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u0386]/g, '');

  const filteredStudents = students.filter(student => {
    const fullName = `${student.first_name} ${student.paternal_surname || ''} ${student.maternal_surname || ''}`.toLowerCase();
    return normalizeText(fullName).includes(normalizeText(searchTerm)) || (student.dni && student.dni.includes(searchTerm));
  });

  const handleWizardSaveDraft = (data, step) => {
    if (!currentStudent) {
      setWizardSavingStatus('saving');
      localStorage.setItem('student_creation_draft', JSON.stringify({ data, step }));
      setTimeout(() => setWizardSavingStatus('saved'), 500);
    }
    setWizardData(data);
  };

  const handleEdit = async (student) => {
    setCurrentStudent(student);
    setIsFetchingDetails(true);
    const partialData = {
      ...initialFormState,
      ...student,
      ...(student.address || {}),
      guardians: student.guardians || []
    };
    setWizardData(partialData);
    setIsModalOpen(true);

    try {
      const detailed = await studentsService.getById(student.id);
      const fullData = Array.isArray(detailed) ? (detailed[0] || student) : (detailed.data || detailed || student);

      const safeStudent = {
        ...initialFormState,
        ...fullData,
        ...(fullData.address || {}),
        guardians: fullData.guardians || []
      };

      setWizardData(safeStudent);
      setCurrentStudent(fullData);
    } catch (err) {
      console.error('Error loading full student details:', err);
    } finally {
      setIsFetchingDetails(false);
    }
  };

  const handleAdd = () => {
    setCurrentStudent(null);
    const draft = localStorage.getItem(DRAFT_KEY);
    if (draft) {
      draftData.current = JSON.parse(draft);
      setIsRecoveryModalOpen(true);
    } else {
      setWizardData(initialFormState);
      setIsModalOpen(true);
    }
  };

  const handleRecoverDraft = () => {
    if (draftData.current) {
      const { data, step } = draftData.current;
      setWizardData({ ...data, currentStep: step });
    }
    setIsRecoveryModalOpen(false);
    setIsModalOpen(true);
  };

  const handleDiscardDraft = () => {
    localStorage.removeItem(DRAFT_KEY);
    setWizardData(initialFormState);
    setIsRecoveryModalOpen(false);
    setIsModalOpen(true);
  };

  const handleWizardSubmit = async (finalData) => {
    try {
      if (currentStudent) {
        await studentsService.update(currentStudent.id, finalData);
      } else {
        await studentsService.create(finalData);
        localStorage.removeItem(DRAFT_KEY);
      }
      await loadStudents();
      setIsModalOpen(false);
    } catch (err) {
      console.error('Error saving student:', err);
      throw err;
    }
  };

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const studentToDelete = useRef(null);

  const confirmDelete = (studentId) => {
    studentToDelete.current = studentId;
    setIsDeleteModalOpen(true);
  };

  const handleDelete = async () => {
    if (!studentToDelete.current) return;
    try {
      await studentsService.delete(studentToDelete.current);
      await loadStudents();
      setIsDeleteModalOpen(false);
      studentToDelete.current = null;
    } catch (err) {
      console.error('Error deleting student:', err);
      setError(err.message || 'Error al eliminar estudiante');
    }
  };

  const handleView = async (student) => {
    try {
      const detailed = await studentsService.getById(student.id);
      const fullData = Array.isArray(detailed) ? (detailed[0] || student) : (detailed.data || detailed || student);
      setDetailStudent(fullData);
    } catch (e) {
      console.warn('Falling back to list student data', e);
      setDetailStudent(student);
    } finally {
      setIsDetailOpen(true);
    }
  };

  return {
    students: filteredStudents,
    loading,
    error,
    searchTerm,
    setSearchTerm,
    page,
    setPage,
    totalPages,
    statusFilter,
    setStatusFilter,
    isModalOpen,
    setIsModalOpen,
    isDetailOpen,
    setIsDetailOpen,
    currentStudent,
    detailStudent,
    wizardSavingStatus,
    isRecoveryModalOpen,
    setIsRecoveryModalOpen,
    isFetchingDetails,
    wizardData,
    isDeleteModalOpen,
    setIsDeleteModalOpen,
    handleWizardSaveDraft,
    handleWizardSubmit,
    handleEdit,
    handleAdd,
    handleRecoverDraft,
    handleDiscardDraft,
    confirmDelete,
    handleDelete,
    handleView
  };
};
 confirmDelete,
    handleDelete,
    handleView
  };
};
