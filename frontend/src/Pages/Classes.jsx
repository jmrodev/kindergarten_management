import { useState, useEffect } from 'react';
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
import DataCardList from '../components/Organisms/DataCardList';
import ClassDetailModal from '../components/Organisms/ClassDetailModal';
import { classFields } from '../config/fields/classFields';
import classesService from '../services/classesService';
import usersService from '../services/usersService';
import Loading from '../components/Atoms/Loading';
import Pagination from '../components/Atoms/Pagination';
import Select from '../components/Atoms/Select';
import Checkbox from '../components/Atoms/Checkbox';
import './Classes.css';

const AGE_GROUP_OPTIONS = [
  { value: 'Sala de 2 años', label: 'Sala de 2 años' },
  { value: 'Sala de 3 años', label: 'Sala de 3 años' },
  { value: 'Sala de 4 años', label: 'Sala de 4 años' },
  { value: 'Sala de 5 años', label: 'Sala de 5 años' }
];

const Classes = () => {
  const [classes, setClasses] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [limit] = useState(10);

  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [currentClass, setCurrentClass] = useState(null);
  const [detailClass, setDetailClass] = useState(null);
  const [formState, setFormState] = useState({
    name: '',
    capacity: '',
    shift: 'Mañana',
    academic_year: new Date().getFullYear(),
    age_group: '',
    maestroId: '',
    is_active: true
  });

  useEffect(() => {
    loadClasses();
    loadTeachers();
  }, [page]);

  const loadClasses = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await classesService.getAll({ page, limit });

      if (response.data && response.meta) {
        setClasses(response.data);
        setTotalPages(response.meta.totalPages);
      } else {
        setClasses(Array.isArray(response) ? response : (response.data || []));
      }
    } catch (err) {
      console.error('Error loading classes:', err);
      setError(err.message || 'Error al cargar salas');
    } finally {
      setLoading(false);
    }
  };

  const loadTeachers = async () => {
    try {
      const response = await usersService.getAll({ limit: 100 });
      const allStaff = response.data || (Array.isArray(response) ? response : []);
      const teacherList = allStaff.filter(s =>
        s.role_name === 'Teacher' || s.role_name === 'Docente' || s.role_name === 'Maestro'
      );
      setTeachers(teacherList);
    } catch (err) {
      console.error('Error loading teachers:', err);
    }
  };

  const normalizeText = (text) => {
    return text ? text.toString().toLowerCase().normalize('NFD').replace(/[\u0300-\u0386]/g, '') : '';
  };

  const filteredClasses = classes.filter(classItem =>
    normalizeText(classItem.name).includes(normalizeText(searchTerm)) ||
    normalizeText(classItem.shift || '').includes(normalizeText(searchTerm))
  );

  const handleEdit = (classItem) => {
    setCurrentClass(classItem);
    setFormState({
      name: classItem.name || '',
      capacity: classItem.capacity ?? '',
      shift: classItem.shift || 'Mañana',
      academic_year: classItem.academic_year || classItem.academicYear || new Date().getFullYear(),
      age_group: classItem.age_group || classItem.ageGroup || '',
      maestroId: classItem.teacher_id || '',
      is_active: classItem.is_active !== undefined ? !!classItem.is_active : true
    });
    setIsModalOpen(true);
  };

  const handleSave = async () => {
    try {
      if (currentClass) {
        await classesService.update(currentClass.id, formState);
      } else {
        await classesService.create(formState);
      }
      await loadClasses();
      setIsModalOpen(false);
    } catch (err) {
      console.error('Error saving class:', err);
      alert('Error al guardar la sala');
    }
  };

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [classToDelete, setClassToDelete] = useState(null);

  const confirmDelete = (classItem) => {
    setClassToDelete(classItem);
    setIsDeleteModalOpen(true);
  };

  const handleDelete = async () => {
    if (!classToDelete) return;
    try {
      await classesService.delete(classToDelete.id);
      await loadClasses();
      setIsDeleteModalOpen(false);
      setClassToDelete(null);
    } catch (err) {
      console.error('Error deleting class:', err);
      alert(err.message || 'Error al eliminar la sala');
    }
  };

  const handleAdd = () => {
    setCurrentClass(null);
    setFormState({
      name: '',
      capacity: '',
      shift: 'Mañana',
      academic_year: new Date().getFullYear(),
      age_group: '',
      maestroId: '',
      is_active: true
    });
    setIsModalOpen(true);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormState(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleAgeGroupChange = (optionValue, isChecked) => {
    setFormState(prev => {
      const currentGroups = prev.age_group ? prev.age_group.split(', ').filter(Boolean) : [];
      const newGroups = isChecked
        ? [...currentGroups, optionValue]
        : currentGroups.filter(g => g !== optionValue);
      return { ...prev, age_group: newGroups.join(', ') };
    });
  };

  const handleView = (classItem) => {
    setDetailClass(classItem);
    setIsDetailOpen(true);
  };

  const isMobile = useIsMobile();

  return (
    <Card className="classes-page">
      <header className="classes-header">
        <Text variant="h1">Salas y Clases</Text>
        <div className="classes-header__actions">
          <Input
            type="text"
            placeholder="Buscar salas..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="classes-header__search"
          />
          <Button variant="primary" onClick={handleAdd}>+ Nueva Sala</Button>
        </div>
      </header>

      {loading ? (
        <Loading message="Cargando salas..." />
      ) : isMobile ? (
        <>
          <DataCardList
            items={filteredClasses}
            title="Clases"
            fields={classFields.filter(f => f.showInMobile)}
            onEdit={handleEdit}
            onDelete={confirmDelete}
            onAdd={handleAdd}
            onItemSelect={handleView}
            itemTitleKey="name"
            showHeader={false}
          />
          <ClassDetailModal classItem={detailClass} isOpen={isDetailOpen} onClose={() => setIsDetailOpen(false)} />
        </>
      ) : (
        <>
          <Table striped bordered responsive>
            <TableHeader>
              <TableRow>
                {classFields.filter(f => f.showInDesktop).map(field => (
                  <TableCell as="th" key={field.key}>{field.label}</TableCell>
                ))}
                <TableCell as="th">Acciones</TableCell>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredClasses.length === 0 ? (
                <TableRow>
                  <TableCell colSpan="10" style={{ textAlign: 'center', padding: '3rem' }}>
                    <Text variant="p" color="tertiary">No se encontraron salas.</Text>
                  </TableCell>
                </TableRow>
              ) : filteredClasses.map(classItem => (
                <TableRow key={classItem.id}>
                  {classFields.filter(f => f.showInDesktop).map(field => (
                    <TableCell key={field.key}>
                      {field.render
                        ? field.render(field.valueFn ? field.valueFn(classItem) : classItem[field.key], classItem)
                        : (field.valueFn ? field.valueFn(classItem) : (classItem[field.key] || 'N/A'))
                      }
                    </TableCell>
                  ))}
                  <TableCell>
                    <div className="classes-table__actions">
                      <Button variant="secondary" size="small" onClick={() => handleView(classItem)}>Ver</Button>
                      <Button variant="secondary" size="small" onClick={() => handleEdit(classItem)}>Editar</Button>
                      <Button variant="danger" size="small" onClick={() => confirmDelete(classItem)}>Borrar</Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <ClassDetailModal classItem={detailClass} isOpen={isDetailOpen} onClose={() => setIsDetailOpen(false)} />
        </>
      )}

      {!loading && !error && (
        <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
      )}

      {/* Edit/Add Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={currentClass ? "Editar Sala" : "Nueva Sala"}
        size="large"
      >
        <div style={{ padding: '0.5rem' }}>
          <div className="classes-modal__grid">
            <FormGroup>
              <Input label="Nombre de la Sala *" name="name" value={formState.name} onChange={handleChange} placeholder="Ej: Sala Azul" required />
            </FormGroup>
            <FormGroup>
              <Input label="Capacidad Máxima" name="capacity" type="number" value={formState.capacity} onChange={handleChange} placeholder="0" />
            </FormGroup>
          </div>

          <div className="classes-modal__grid">
            <FormGroup>
              <Select label="Turno" name="shift" value={formState.shift} onChange={handleChange} options={[
                { value: 'Mañana', label: 'Mañana' },
                { value: 'Tarde', label: 'Tarde' },
                { value: 'Completo', label: 'Completo' }
              ]} />
            </FormGroup>
            <FormGroup>
              <Input label="Año Académico" name="academic_year" type="number" value={formState.academic_year} onChange={handleChange} required />
            </FormGroup>
          </div>

          <FormGroup>
            <Select
              label="Maestro/a Asignado/a"
              name="maestroId"
              value={formState.maestroId}
              onChange={handleChange}
              options={teachers.map(teacher => ({ value: teacher.id, label: `${teacher.first_name} ${teacher.paternal_surname}` }))}
            />
          </FormGroup>

          <FormGroup>
            <Text variant="sm" weight="bold" style={{ display: 'block', marginBottom: '0.75rem' }}>Grupos de Edad / Referencia</Text>
            <div className="classes-modal__age-groups">
              {AGE_GROUP_OPTIONS.map(option => (
                <Checkbox
                  key={option.value}
                  label={option.label}
                  checked={(formState.age_group || '').split(', ').includes(option.value)}
                  onChange={(e) => handleAgeGroupChange(option.value, e.target.checked)}
                />
              ))}
            </div>
          </FormGroup>

          <div className="classes-modal__active-banner">
            <Checkbox label="Sala Activa (visible en el sistema)" name="is_active" checked={formState.is_active} onChange={handleChange} />
          </div>
        </div>

        <div className="classes-modal__footer">
          <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Cancelar</Button>
          <Button variant="primary" onClick={handleSave}>Guardar Sala</Button>
        </div>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} title="Confirmar Eliminación">
        <div style={{ padding: '1.5rem' }}>
          <Text variant="p">¿Está seguro que desea eliminar la sala <strong>{classToDelete?.name}</strong>?</Text>
          <Text variant="p" color="tertiary">Esta acción no se puede deshacer.</Text>
          <div className="classes-modal__footer">
            <Button variant="secondary" onClick={() => setIsDeleteModalOpen(false)}>Cancelar</Button>
            <Button variant="danger" onClick={handleDelete}>Eliminar</Button>
          </div>
        </div>
      </Modal>
    </Card>
  );
};

export default Classes;