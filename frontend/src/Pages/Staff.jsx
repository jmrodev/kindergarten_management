import Card from '../components/Atoms/Card';
import Text from '../components/Atoms/Text';
import Button from '../components/Atoms/Button';
import Input from '../components/Atoms/Input';
import Table from '../components/Atoms/Table';
import TableRow from '../components/Atoms/TableRow';
import TableCell from '../components/Atoms/TableCell';
import TableHeader from '../components/Atoms/TableHeader';
import TableBody from '../components/Atoms/TableBody';
import useIsMobile from '../hooks/useIsMobile';
import MobileStaff from '../components/Organisms/MobileStaff';
import StaffDetailModal from '../components/Organisms/StaffDetailModal';
import StaffFormModal from '../components/Organisms/StaffFormModal';
import Loading from '../components/Atoms/Loading';
import Pagination from '../components/Atoms/Pagination';
import { useStaff } from '../hooks/useStaff';
import './Staff.css';

const Staff = () => {
  const {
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
    handleChange,
    confirmDelete,
    handleView
  } = useStaff();

  const isMobile = useIsMobile();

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
            {displayStaff.length === 0 ? (
              <TableRow>
                <TableCell colSpan="7" style={{ textAlign: 'center', padding: '3rem' }}>
                  <Text variant="p" color="tertiary">No se encontró personal con los criterios de búsqueda.</Text>
                </TableCell>
              </TableRow>
            ) : displayStaff.map(person => (
              <TableRow key={person.id}>
                <TableCell><strong>{person.name}</strong></TableCell>
                <TableCell>{person.role_name}</TableCell>
                <TableCell><span className="text-secondary">{person.dni}</span></TableCell>
                <TableCell>{person.email}</TableCell>
                <TableCell>{person.classroom_name || <span className="text-tertiary">Sin Salón</span>}</TableCell>
                <TableCell>
                  <span className={`status-badge status-${person.is_active ? 'activo' : 'inactivo'}`}>
                    {person.status}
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

      <StaffFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        currentStaff={currentStaff}
        formState={formState}
        setFormState={setFormState}
        roles={roles}
        availableClassrooms={availableClassrooms}
        onChange={handleStaffFormChange}
      />

      <StaffDetailModal staff={detailStaff} isOpen={isDetailOpen} onClose={() => setIsDetailOpen(false)} />
    </Card>
  );
};

export default Staff;
