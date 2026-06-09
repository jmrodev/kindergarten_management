import { useReducer, useEffect, useCallback } from 'react';
import classesService from '../services/classesService';
import usersService from '../services/usersService';

const LIMIT = 10;

const initialState = {
  classes: [],
  teachers: [],
  loading: true,
  error: null,
  page: 1,
  totalPages: 1,
  searchTerm: '',
  isModalOpen: false,
  isDetailOpen: false,
  isDeleteModalOpen: false,
  currentClass: null,
  detailClass: null,
  classToDelete: null,
  formState: {
    name: '',
    capacity: '',
    shift: 'Mañana',
    academic_year: new Date().getFullYear(),
    age_group: '',
    maestroId: '',
    is_active: true
  }
};

function classesReducer(state, action) {
  switch (action.type) {
    case 'FETCH_START':
      return { ...state, loading: true, error: null };
    case 'FETCH_CLASSES_SUCCESS':
      return {
        ...state,
        loading: false,
        classes: action.payload.classes,
        totalPages: action.payload.totalPages
      };
    case 'FETCH_TEACHERS_SUCCESS':
      return { ...state, teachers: action.payload };
    case 'FETCH_ERROR':
      return { ...state, loading: false, error: action.payload };
    case 'SET_PAGE':
      return { ...state, page: action.payload };
    case 'SET_SEARCH_TERM':
      return { ...state, searchTerm: action.payload };
    case 'OPEN_ADD_MODAL':
      return {
        ...state,
        currentClass: null,
        formState: initialState.formState,
        isModalOpen: true
      };
    case 'OPEN_EDIT_MODAL':
      return {
        ...state,
        currentClass: action.payload.classItem,
        formState: action.payload.formState,
        isModalOpen: true
      };
    case 'CLOSE_MODAL':
      return { ...state, isModalOpen: false };
    case 'OPEN_DETAIL':
      return { ...state, detailClass: action.payload, isDetailOpen: true };
    case 'CLOSE_DETAIL':
      return { ...state, isDetailOpen: false };
    case 'CONFIRM_DELETE':
      return { ...state, classToDelete: action.payload, isDeleteModalOpen: true };
    case 'CANCEL_DELETE':
      return { ...state, isDeleteModalOpen: false, classToDelete: null };
    case 'UPDATE_FORM_FIELD':
      return {
        ...state,
        formState: {
          ...state.formState,
          [action.payload.name]: action.payload.value
        }
      };
    case 'UPDATE_AGE_GROUPS':
      return {
        ...state,
        formState: {
          ...state.formState,
          age_group: action.payload
        }
      };
    default:
      return state;
  }
}

export const useClasses = () => {
  const [state, dispatch] = useReducer(classesReducer, initialState);

  const loadClasses = useCallback(async () => {
    try {
      dispatch({ type: 'FETCH_START' });
      const response = await classesService.getAll({ page: state.page, limit: LIMIT });

      if (response.data && response.meta) {
        dispatch({
          type: 'FETCH_CLASSES_SUCCESS',
          payload: {
            classes: response.data,
            totalPages: response.meta.totalPages
          }
        });
      } else {
        dispatch({
          type: 'FETCH_CLASSES_SUCCESS',
          payload: {
            classes: Array.isArray(response) ? response : (response.data || []),
            totalPages: 1
          }
        });
      }
    } catch (err) {
      console.error('Error loading classes:', err);
      dispatch({ type: 'FETCH_ERROR', payload: err.message || 'Error al cargar salas' });
    }
  }, [state.page]);

  const loadTeachers = useCallback(async () => {
    try {
      const response = await usersService.getAll({ limit: 100 });
      const allStaff = response.data || (Array.isArray(response) ? response : []);
      const teacherList = allStaff.filter(s =>
        s.role_name === 'Teacher' || s.role_name === 'Docente' || s.role_name === 'Maestro'
      );
      dispatch({ type: 'FETCH_TEACHERS_SUCCESS', payload: teacherList });
    } catch (err) {
      console.error('Error loading teachers:', err);
    }
  }, []);

  useEffect(() => {
    loadClasses();
    loadTeachers();
  }, [loadClasses, loadTeachers]);

  const normalizeText = (text) => {
    return text ? text.toString().toLowerCase().normalize('NFD').replace(/[\u0300-\u0386]/g, '') : '';
  };

  const filteredClasses = state.classes.filter(classItem =>
    normalizeText(classItem.name).includes(normalizeText(state.searchTerm)) ||
    normalizeText(classItem.shift || '').includes(normalizeText(state.searchTerm))
  );

  const openEditModal = (classItem) => {
    const formState = {
      name: classItem.name || '',
      capacity: classItem.capacity ?? '',
      shift: classItem.shift || 'Mañana',
      academic_year: classItem.academic_year || classItem.academicYear || new Date().getFullYear(),
      age_group: classItem.age_group || classItem.ageGroup || '',
      maestroId: classItem.teacher_id || '',
      is_active: classItem.is_active !== undefined ? !!classItem.is_active : true
    };
    dispatch({ type: 'OPEN_EDIT_MODAL', payload: { classItem, formState } });
  };

  const saveClass = async () => {
    try {
      if (state.currentClass) {
        await classesService.update(state.currentClass.id, state.formState);
      } else {
        await classesService.create(state.formState);
      }
      await loadClasses();
      dispatch({ type: 'CLOSE_MODAL' });
    } catch (err) {
      console.error('Error saving class:', err);
      throw err;
    }
  };

  const openDeleteConfirmation = (classItem) => {
    dispatch({ type: 'CONFIRM_DELETE', payload: classItem });
  };

  const performDelete = async () => {
    if (!state.classToDelete) return;
    try {
      await classesService.delete(state.classToDelete.id);
      await loadClasses();
      dispatch({ type: 'CANCEL_DELETE' });
    } catch (err) {
      console.error('Error deleting class:', err);
      throw err;
    }
  };

  const openAddModal = () => {
    dispatch({ type: 'OPEN_ADD_MODAL' });
  };

  const updateClassFormField = (e) => {
    const { name, value, type, checked } = e.target;
    dispatch({
      type: 'UPDATE_FORM_FIELD',
      payload: {
        name,
        value: type === 'checkbox' ? checked : value
      }
    });
  };

  const updateAgeGroups = (optionValue, isChecked) => {
    const currentGroups = state.formState.age_group ? state.formState.age_group.split(', ').filter(Boolean) : [];
    const newGroups = isChecked
      ? [...currentGroups, optionValue]
      : currentGroups.filter(g => g !== optionValue);
    dispatch({ type: 'UPDATE_AGE_GROUPS', payload: newGroups.join(', ') });
  };

  const viewClassDetails = (classItem) => {
    dispatch({ type: 'OPEN_DETAIL', payload: classItem });
  };

  const closeDetail = () => dispatch({ type: 'CLOSE_DETAIL' });
  const closeModal = () => dispatch({ type: 'CLOSE_MODAL' });
  const cancelDelete = () => dispatch({ type: 'CANCEL_DELETE' });
  const setPage = (page) => dispatch({ type: 'SET_PAGE', payload: page });
  const setSearchTerm = (term) => dispatch({ type: 'SET_SEARCH_TERM', payload: term });

  return {
    ...state,
    classes: filteredClasses,
    setPage,
    setSearchTerm,
    closeModal,
    closeDetail,
    openEditModal,
    saveClass,
    openDeleteConfirmation,
    performDelete,
    openAddModal,
    updateClassFormField,
    updateAgeGroups,
    viewClassDetails,
    cancelDelete,
    loadClasses
  };
};

