import React, { useState, useEffect } from 'react';
import Card from '../components/Atoms/Card';
import Text from '../components/Atoms/Text';
import Button from '../components/Atoms/Button';
import Input from '../components/Atoms/Input';
import Table from '../components/Atoms/Table';
import TableRow from '../components/Atoms/TableRow';
import TableCell from '../components/Atoms/TableCell';
import TableHeader from '../components/Atoms/TableHeader';
import TableBody from '../components/Atoms/TableBody';
import Modal from '../components/Atoms/Modal';
import FormGroup from '../components/Molecules/FormGroup';
import useIsMobile from '../hooks/useIsMobile';
import MobileStaff from '../components/Organisms/MobileStaff';
import StaffDetailModal from '../components/Organisms/StaffDetailModal';
import usersService from '../services/usersService';
import classesService from '../services/classesService';
import Loading from '../components/Atoms/Loading';
import Pagination from '../components/Atoms/Pagination';
import Select from '../components/Atoms/Select';
import Checkbox from '../components/Atoms/Checkbox';
import './Staff.css';

const Staff = () => {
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

  const [formState, setFormState] = useState({
    first_name: '',
    paternal_surname: '',
    dni: '',
    email: '',
    classroom_id: '',
    phone: '',
    role_id: '',
    is_active: true
  });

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
      alert("Error al guardar personal: " + (e.message || "Error desconocido"));
    }
  };

  const handleAdd = async () => {
    setCurrentStaff(null);
    setFormState({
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
    });

    await loadAvailableClassrooms();
    setIsModalOpen(true);
  };

  const handleChange = (e) => {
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
        loadStaff();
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

  const isMobile = useIsMobile();

  const displayStaff = filteredStaff.map(t => ({
    ...t,
    name: `${t.first_name} ${t.paternal_surname}`,
    classroom: t.classroom_name || 'Sin Asignar',
    status: t.is_active ? 'Activo' : 'Inactivo'
  }));

  const modals = (
    <>
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={currentStaff ? "Editar Personal" : "Agregar Personal"}
        size="large"
      >
        <div style={{ padding: '0.5rem' }}>
          <div className="staff-modal__grid">
            <FormGroup>
              <Input label="Nombre *" name="first_name" value={formState.first_name} onChange={handleChange} placeholder="Ej: María" required />
            </FormGroup>
            <FormGroup>
              <Input label="Segundo Nombre" name="middle_name_optional" value={formState.middle_name_optional} onChange={handleChange} />
            </FormGroup>
          </div>

          <div className="staff-modal__grid">
            <FormGroup>
              <Input label="Apellido Paterno *" name="paternal_surname" value={formState.paternal_surname} onChange={handleChange} placeholder="Ej: Pérez" required />
            </FormGroup>
            <FormGroup>
              <Input label="Apellido Materno" name="maternal_surname" value={formState.maternal_surname} onChange={handleChange} />
            </FormGroup>
          </div>

          <div className="staff-modal__grid">
            <FormGroup>
              <Input label="DNI *" name="dni" value={formState.dni} onChange={handleChange} placeholder="Ej: 12345678" required />
            </FormGroup>
            <FormGroup>
              <Input label="Teléfono" name="phone" value={formState.phone} onChange={handleChange} placeholder="Ej: 221..." />
            </FormGroup>
          </div>

          <div className="staff-modal__grid">
            <FormGroup>
              <Input label="Email Access *" name="email" type="email" value={formState.email} onChange={handleChange} placeholder="nombre@ejemplo.com" required />
            </FormGroup>
            <FormGroup>
              <Input label="Email Secundario" name="email_optional" type="email" value={formState.email_optional} onChange={handleChange} placeholder="otro@ejemplo.com" />
            </FormGroup>
          </div>

          <div className="staff-modal__grid">
            <FormGroup>
              <Select
                label="Rol *"
                name="role_id"
                value={formState.role_id}
                onChange={handleChange}
                required
                options={roles.map(r => ({ value: r.id, label: r.role_name }))}
              />
            </FormGroup>
            <FormGroup>
              <Select
                label="Salón Asignado"
                name="classroom_id"
                value={formState.classroom_id}
                onChange={handleChange}
                options={availableClassrooms.map(c => ({ value: c.id, label: c.name }))}
              />
            </FormGroup>
          </div>

          <div className="staff-modal__active-banner">
            <Checkbox
              id="is_active_checkbox"
              label="Usuario con acceso activo"
              name="is_active"
              checked={formState.is_active}
              onChange={(e) => setFormState(prev => ({ ...prev, is_active: e.target.checked }))}
            />
            <span className="staff-modal__active-meta">(Permite el acceso al sistema)</span>
          </div>
        </div>

        <div className="staff-modal__footer">
          <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Cancelar</Button>
          <Button variant="primary" onClick={handleSave}>Guardar Personal</Button>
        </div>
      </Modal>

      <StaffDetailModal staff={detailStaff} isOpen={isDetailOpen} onClose={() => setIsDetailOpen(false)} />
    </>
  );

  return (
    <Card className="staff-page">
      <header className="staff-header">
        <Text variant="h1">Personal de la Institución</Text>
        <div className="staff-header__actions">
          <Input
            type="text"
            placeholder="Buscar por nombre, DNI o email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="staff-header__search"
          />
          <Button variant="primary" onClick={handleAdd}>+ Nuevo Personal</Button>
        </div>
      </header>

      {loading ? (
        <Loading message="Cargando listado de personal..." />
      ) : isMobile ? (
        <MobileStaff
          staff={displayStaff}
          onEdit={handleEdit}
          onDelete={(t) => confirmDelete(t.id)}
          onAdd={handleAdd}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          onView={handleView}
        />
      ) : (
        <Table striped bordered responsive>
          <TableHeader>
            <TableRow>
              <TableCell as="th">Nombre Completo</TableCell>
              <TableCell as="th">Rol / Función</TableCell>
              <TableCell as="th">DNI</TableCell>
              <TableCell as="th">Email</TableCell>
              <TableCell as="th">Salón</TableCell>
              <TableCell as="th">Estado</TableCell>
              <TableCell as="th">Acciones</TableCell>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredStaff.length === 0 ? (
              <TableRow>
                <TableCell colSpan="7" style={{ textAlign: 'center', padding: '3rem' }}>
                  <Text variant="p" color="tertiary">No se encontró personal con los criterios de búsqueda.</Text>
                </TableCell>
              </TableRow>
            ) : filteredStaff.map(person => (
              <TableRow key={person.id}>
                <TableCell><strong>{person.first_name} {person.paternal_surname}</strong></TableCell>
                <TableCell>{person.role_name}</TableCell>
                <TableCell><span className="text-secondary">{person.dni}</span></TableCell>
                <TableCell>{person.email}</TableCell>
                <TableCell>{person.classroom_name || <span className="text-tertiary">Sin Salón</span>}</TableCell>
                <TableCell>
                  <span className={`status-badge status-${person.is_active ? 'activo' : 'inactivo'}`}>
                    {person.is_active ? 'Activo' : 'Inactivo'}
                  </span>
                </TableCell>
                <TableCell>
                  <div className="staff-table__actions">
                    <Button variant="secondary" size="small" onClick={() => handleView(person)}>Ver</Button>
                    <Button variant="secondary" size="small" onClick={() => handleEdit(person)}>Editar</Button>
                    <Button variant="danger" size="small" onClick={() => confirmDelete(person.id)}>Borrar</Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}

      {!loading && (
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      )}

      {modals}
    </Card>
  );
};

export default Staff;