import { useState, useEffect } from 'react';
import usersService from '../services/usersService';
import classesService from '../services/classesService';

export const useStaff = () => {
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [limit] = useState(10);
  const [roles, setRoles] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [currentStaff, setCurrentStaff] = useState(null);
  const [detailStaff, setDetailStaff] = useState(null);
  const [availableClassrooms, setAvailableClassrooms] = useState([]);

  const initialFormState = {
    first_name: '',
    middle_name_optional: '',
    third_name_optional: '',
    paternal_surname: '',
    maternal_surname: '',
    preferred_surname: '',
    dni: '',
    email: '',
    email_optional: '',
    classroom_id: '',
    phone: '',
    role_id: '',
    is_active: true
  };

  const [formState, setFormState] = useState(initialFormState);

  useEffect(() => {
    fetchRoles();
    loadStaff();
  }, [page]);

  const fetchRoles = async () => {
    try {
      const rolesData = await usersService.getRoles();
      setRoles(Array.isArray(rolesData) ? rolesData : (rolesData.data || []));
    } catch (err) {
      console.error("Error fetching roles", err);
    }
  };

  const loadStaff = async () => {
    try {
      setLoading(true);
      const response = await usersService.getAll({ page, limit });

      let allStaff = [];
      if (response.data) {
        allStaff = response.data;
        if (response.meta) setTotalPages(response.meta.totalPages);
      } else if (Array.isArray(response)) {
        allStaff = response;
      }

      setStaff(allStaff);
    } catch (err) {
      console.error("Error loading staff", err);
    } finally {
      setLoading(false);
    }
  };

  const loadAvailableClassrooms = async (currentClassroomId = null) => {
    try {
      const response = await classesService.getAll({ unassignedOnly: true, limit: 100 });
      let allOptions = response.data || [];

      if (currentClassroomId) {
        try {
          const currentClass = await classesService.getById(currentClassroomId);
          const classData = currentClass.data || currentClass;
          if (classData && !allOptions.find(c => c.id === classData.id)) {
            allOptions.push(classData);
          }
        } catch (e) {
          console.error("Error fetching current classroom for edit", e);
        }
      }
      setAvailableClassrooms(allOptions);
    } catch (err) {
      console.error("Error loading classrooms", err);
    }
  };

  const normalizeText = (text) => {
    return text ? text.toString().toLowerCase().normalize('NFD').replace(/[\u0300-\u0386]/g, '') : '';
  };

  const filteredStaff = staff.filter(person => {
    const fullName = `${person.first_name} ${person.paternal_surname}`;
    return normalizeText(fullName).includes(normalizeText(searchTerm)) ||
      (person.dni && person.dni.includes(searchTerm)) ||
      (person.email && normalizeText(person.email).includes(normalizeText(searchTerm)));
  });

  const handleEdit = async (person) => {
    setCurrentStaff(person);
    setFormState({
      first_name: person.first_name || '',
      middle_name_optional: person.middle_name_optional || '',
      third_name_optional: person.third_name_optional || '',
      paternal_surname: person.paternal_surname || '',
      maternal_surname: person.maternal_surname || '',
      preferred_surname: person.preferred_surname || '',
      dni: person.dni || '',
      email: person.email || '',
      email_optional: person.email_optional || '',
      classroom_id: person.classroom_id || '',
      phone: person.phone || '',
      role_id: person.role_id || '',
      is_active: person.is_active !== undefined ? person.is_active : true
    });

    await loadAvailableClassrooms(person.classroom_id);
    setIsModalOpen(true);
  };

  const handleSave = async () => {
    try {
      const payload = { ...formState };
      if (!payload.role_id) {
        alert("Por favor seleccione un rol");
        return;
      }

      if (currentStaff) {
        await usersService.update(currentStaff.id, payload);
        if (payload.classroom_id && payload.classroom_id !== currentStaff.classroom_id) {
          await classesService.update(payload.classroom_id, { teacher_id: currentStaff.id });
        }
      } else {
        const newStaff = await usersService.create(payload);
        if (payload.classroom_id && newStaff && (newStaff.id || newStaff.data?.id)) {
          const newId = newStaff.id || newStaff.data?.id;
          await classesService.update(payload.classroom_id, { teacher_id: newId });
        }
      }

      setIsModalOpen(false);
      await loadStaff();
    } catch (e) {
      console.error("Error saving staff", e);
      throw e;
    }
  };

  const handleAdd = async () => {
    setCurrentStaff(null);
    setFormState(initialFormState);
    await loadAvailableClassrooms();
    setIsModalOpen(true);
  };

  const handleStaffFormChange = (e) => {
    const { name, value } = e.target;
    setFormState(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const confirmDelete = async (id) => {
    if (window.confirm("¿Está seguro que desea eliminar este miembro del personal?")) {
      try {
        await usersService.delete(id);
        await loadStaff();
      } catch (e) {
        console.error(e);
        alert("Error al eliminar");
      }
    }
  };

  const handleView = (person) => {
    setDetailStaff(person);
    setIsDetailOpen(true);
  };

  const displayStaff = filteredStaff.map(t => ({
    ...t,
    name: `${t.first_name} ${t.paternal_surname}`,
    classroom: t.classroom_name || 'Sin Asignar',
    status: t.is_active ? 'Activo' : 'Inactivo'
  }));

  return {
    staff: filteredStaff,
    displayStaff,
    loading,
    page,
    setPage,
    totalPages,
    roles,
    searchTerm,
    setSearchTerm,
    isModalOpen,
    setIsModalOpen,
    isDetailOpen,
    setIsDetailOpen,
    currentStaff,
    detailStaff,
    availableClassrooms,
    formState,
    setFormState,
    handleEdit,
    handleSave,
    handleAdd,
    handleStaffFormChange,
    confirmDelete,
    handleView,
    loadStaff
  };
};
