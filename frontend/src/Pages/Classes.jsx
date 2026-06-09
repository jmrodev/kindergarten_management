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
import DataCardList from '../components/Organisms/DataCardList';
import ClassDetailModal from '../components/Organisms/ClassDetailModal';
import ClassFormModal from '../components/Organisms/ClassFormModal';
import ClassDeleteModal from '../components/Organisms/ClassDeleteModal';
import { classFields } from '../config/fields/classFields';
import Loading from '../components/Atoms/Loading';
import Pagination from '../components/Atoms/Pagination';
import { useClasses } from '../hooks/useClasses';
import './Classes.css';

const ClassesHeader = ({ searchTerm, onSearchChange, onAdd }) => (
  <header className="classes-header">
    <Text variant="h1">Salas y Clases</Text>
    <div className="classes-header__actions">
      <Input
        type="text"
        placeholder="Buscar salas..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        className="classes-header__search"
      />
      <Button variant="primary" onClick={onAdd}>+ Nueva Sala</Button>
    </div>
  </header>
);

const ClassesDesktopTable = ({ classes, onView, onEdit, onDelete }) => (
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
      {classes.length === 0 ? (
        <TableRow>
          <TableCell colSpan="10" style={{ textAlign: 'center', padding: '3rem' }}>
            <Text variant="p" color="tertiary">No se encontraron salas.</Text>
          </TableCell>
        </TableRow>
      ) : classes.map(classItem => (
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
              <Button variant="secondary" size="small" onClick={() => onView(classItem)}>Ver</Button>
              <Button variant="secondary" size="small" onClick={() => onEdit(classItem)}>Editar</Button>
              <Button variant="danger" size="small" onClick={() => onDelete(classItem)}>Borrar</Button>
            </div>
          </TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
);

const Classes = () => {
  const {
    classes,
    teachers,
    loading,
    error,
    page,
    setPage,
    totalPages,
    searchTerm,
    setSearchTerm,
    isModalOpen,
    isDetailOpen,
    isDeleteModalOpen,
    currentClass,
    detailClass,
    classToDelete,
    formState,
    openEditModal,
    saveClass,
    openDeleteConfirmation,
    performDelete,
    openAddModal,
    updateClassFormField,
    updateAgeGroups,
    viewClassDetails,
    closeModal,
    closeDetail,
    cancelDelete
  } = useClasses();

  const isMobile = useIsMobile();

  return (
    <Card className="classes-page">
      <ClassesHeader
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onAdd={openAddModal}
      />

      {loading ? (
        <Loading message="Cargando salas..." />
      ) : isMobile ? (
        <DataCardList
          items={classes}
          title="Clases"
          fields={classFields.filter(f => f.showInMobile)}
          onEdit={openEditModal}
          onDelete={openDeleteConfirmation}
          onAdd={openAddModal}
          onItemSelect={viewClassDetails}
          itemTitleKey="name"
          showHeader={false}
        />
      ) : (
        <ClassesDesktopTable
          classes={classes}
          onView={viewClassDetails}
          onEdit={openEditModal}
          onDelete={openDeleteConfirmation}
        />
      )}

      <ClassDetailModal
        classItem={detailClass}
        isOpen={isDetailOpen}
        onClose={closeDetail}
      />

      {!loading && !error && (
        <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
      )}

      <ClassFormModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onSave={saveClass}
        currentClass={currentClass}
        formState={formState}
        teachers={teachers}
        onChange={updateClassFormField}
        onAgeGroupChange={updateAgeGroups}
      />

      <ClassDeleteModal
        isOpen={isDeleteModalOpen}
        onClose={cancelDelete}
        onConfirm={performDelete}
        className={classToDelete?.name}
      />
    </Card>
  );
};

export default Classes;
