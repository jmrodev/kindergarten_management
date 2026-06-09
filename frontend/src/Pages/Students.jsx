import Modal from '../components/Atoms/Modal';
import useIsMobile from '../hooks/useIsMobile';
import DesktopStudents from '../components/Organisms/DesktopStudents';
import MobileStudents from '../components/Organisms/MobileStudents';
import StudentDetailModal from '../components/Organisms/StudentDetailModal';
import StudentWizard from '../components/Organisms/StudentWizard';
import Pagination from '../components/Atoms/Pagination';
import StudentDeleteModal from '../components/Organisms/StudentDeleteModal';
import StudentDraftModal from '../components/Organisms/StudentDraftModal';
import { useStudents } from '../hooks/useStudents';

const Students = () => {
  const {
    students,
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
  } = useStudents();

  const isMobile = useIsMobile();

  return (
    <>
      {isMobile ? (
        <MobileStudents
          students={students}
          onEdit={handleEdit}
          onDelete={confirmDelete}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          onView={handleView}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
        />
      ) : (
        <DesktopStudents
          students={students}
          onEdit={handleEdit}
          onDelete={confirmDelete}
          onAdd={handleAdd}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          onView={handleView}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
        />
      )}

      {!loading && !error && (
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={currentStudent ? "Editar Estudiante" : "Nuevo Estudiante"}
        size="large"
      >
        <StudentWizard
          initialData={wizardData}
          onSaveDraft={handleWizardSaveDraft}
          onSubmit={handleWizardSubmit}
          isLoading={isFetchingDetails}
          title={null}
          savingStatus={currentStudent ? 'saved' : wizardSavingStatus}
        />
      </Modal>

      <StudentDetailModal 
        student={detailStudent} 
        isOpen={isDetailOpen} 
        onClose={() => setIsDetailOpen(false)} 
      />

      <StudentDraftModal
        isOpen={isRecoveryModalOpen}
        onClose={() => setIsRecoveryModalOpen(false)}
        onDiscard={handleDiscardDraft}
        onRecover={handleRecoverDraft}
      />

      <StudentDeleteModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDelete}
      />
    </>
  );
};

export default Students;
