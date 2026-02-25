import Card from '../Atoms/Card';
import './Students.css';
import Input from '../Atoms/Input';
import Select from '../Atoms/Select';
import DataCardList from '../Organisms/DataCardList';
import { usePermissions } from '../../context/PermissionsContext';
import { studentFields } from '../../config/fields/studentFields.jsx';

const MobileStudents = ({ students, onEdit, onDelete, searchTerm, setSearchTerm, onView, statusFilter, onStatusFilterChange }) => {
  const { permissions: perms = {} } = usePermissions();
  const canView = perms['alumnos:ver'] !== undefined ? perms['alumnos:ver'] : true;
  const canEdit = perms['students:edit'] !== undefined ? perms['students:edit'] : true;
  const canDelete = perms['students:delete'] !== undefined ? perms['students:delete'] : true;

  const cardFields = studentFields.filter(field => field.showInMobile);

  const studentsWithFullName = students.map(s => ({
    ...s,
    full_name: `${s.first_name} ${s.paternal_surname || ''} ${s.maternal_surname || ''}`.trim()
  }));

  return (
    <Card className="mobile-students">
      <div className="mobile-students__header">
        <Input
          type="text"
          placeholder="Buscar estudiantes..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="mobile-students__search"
        />
        <Select
          value={statusFilter}
          onChange={(e) => onStatusFilterChange(e.target.value)}
          className="mobile-students__filter"
          options={[
            { value: '', label: 'Todos los Estados' },
            { value: 'activo', label: 'Activo' },
            { value: 'preinscripto', label: 'Preinscripto' },
            { value: 'pendiente', label: 'Pendiente' },
            { value: 'inscripto', label: 'Inscripto' },
            { value: 'egresado', label: 'Egresado' },
            { value: 'sorteo', label: 'Sorteo' },
            { value: 'inactivo', label: 'Inactivo' },
            { value: 'rechazado', label: 'Rechazado' }
          ]}
        />
      </div>

      <DataCardList
        items={studentsWithFullName}
        title="Estudiantes"
        fields={cardFields}
        onEdit={canEdit ? onEdit : null}
        onItemSelect={canView ? onView : null}
        onDelete={canDelete ? onDelete : null}
        itemTitleKey="full_name"
        showHeader={false}
      />
    </Card>
  );
};

export default MobileStudents;
