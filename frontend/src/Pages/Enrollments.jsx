import { useState, useEffect } from 'react';
import Card from '../components/Atoms/Card';
import Text from '../components/Atoms/Text';
import Button from '../components/Atoms/Button';
import Select from '../components/Atoms/Select';
import Input from '../components/Atoms/Input';
import Table from '../components/Atoms/Table';
import TableRow from '../components/Atoms/TableRow';
import TableCell from '../components/Atoms/TableCell';
import TableHeader from '../components/Atoms/TableHeader';
import TableBody from '../components/Atoms/TableBody';
import Loading from '../components/Atoms/Loading';
import enrollmentManagementService from '../services/enrollmentManagementService';
import './Enrollments.css';

const Enrollments = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('Todos');

  useEffect(() => {
    fetchEnrollments();
  }, []);

  const fetchEnrollments = async () => {
    setLoading(true);
    setError(null);
    try {
      const [pendingRes, completedRes] = await Promise.all([
        enrollmentManagementService.getPending(),
        enrollmentManagementService.getCompleted()
      ]);

      const pendingData = pendingRes.data || pendingRes || [];
      const completedData = completedRes.data || completedRes || [];

      const allEnrollments = [...pendingData, ...completedData].sort((a, b) => {
        return new Date(b.submitted_at) - new Date(a.submitted_at);
      });

      setEnrollments(allEnrollments);
    } catch (err) {
      console.error('Error fetching enrollments:', err);
      setError('Error al cargar la lista de inscripciones. Verifique permisos o conexión.');
    } finally {
      setLoading(false);
    }
  };

  const normalizeText = (text) => {
    if (!text) return '';
    return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u0386]/g, '');
  };

  const filteredEnrollments = enrollments.filter(enrollment => {
    const fullName = `${enrollment.first_name || ''} ${enrollment.paternal_surname || ''}`;
    const dni = enrollment.student_dni || '';

    const matchesSearch = normalizeText(fullName).includes(normalizeText(searchTerm)) ||
      dni.includes(searchTerm);

    let mappedStatus = enrollment.status;
    if (mappedStatus === 'pending_review') mappedStatus = 'pendiente';
    if (mappedStatus === 'approved') mappedStatus = 'aprobado';
    if (mappedStatus === 'rejected') mappedStatus = 'rechazado';

    const matchesStatus = selectedStatus === 'Todos' || mappedStatus === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  const handleApprove = async (id) => {
    if (!window.confirm('¿Está seguro de querer aprobar esta inscripción?')) return;
    try {
      await enrollmentManagementService.approve(id);
      fetchEnrollments();
    } catch (err) {
      alert('Error al aprobar: ' + (err.payload?.message || err.message));
    }
  };

  const handleReject = async (id) => {
    const reason = window.prompt('Por favor, ingrese el motivo del rechazo:');
    if (reason === null) return;
    if (!reason.trim()) {
      alert('El motivo es obligatorio para rechazar.');
      return;
    }

    try {
      await enrollmentManagementService.reject(id, reason);
      fetchEnrollments();
    } catch (err) {
      alert('Error al rechazar: ' + (err.payload?.message || err.message));
    }
  };

  return (
    <Card className="enrollments">
      <header className="enrollments__header">
        <Text variant="h1">Portal de Inscripciones</Text>
        <div className="enrollments__actions">
          <Button variant="secondary" onClick={fetchEnrollments} disabled={loading}>
            {loading ? 'Cargando...' : 'Actualizar'}
          </Button>
        </div>
      </header>

      {error && <div className="error-message">{error}</div>}

      <div className="enrollments__filters">
        <Select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
          className="enrollments__status-select"
          options={[
            { value: 'Todos', label: 'Todos los estados' },
            { value: 'pendiente', label: 'Pendiente' },
            { value: 'aprobado', label: 'Aprobado' },
            { value: 'rechazado', label: 'Rechazado' }
          ]}
        />
        <Input
          type="text"
          placeholder="Buscar por nombre o DNI..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="enrollments__search-input"
        />
      </div>

      {loading ? (
        <Loading message="Cargando inscripciones..." />
      ) : (
        <div className="enrollments__table-container">
          <Table striped bordered responsive hover>
            <TableHeader>
              <TableRow>
                <TableCell as="th">ID</TableCell>
                <TableCell as="th">Estudiante</TableCell>
                <TableCell as="th">DNI</TableCell>
                <TableCell as="th">Turno</TableCell>
                <TableCell as="th">Estado</TableCell>
                <TableCell as="th">Fecha Envío</TableCell>
                <TableCell as="th" className="enrollments__actions-header">Acciones</TableCell>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredEnrollments.length === 0 ? (
                <TableRow>
                  <TableCell colSpan="7" style={{ textAlign: 'center', padding: '3rem' }}>
                    <Text variant="p" color="tertiary">No se encontraron solicitudes.</Text>
                  </TableCell>
                </TableRow>
              ) : filteredEnrollments.map(enrollment => {
                const fullName = `${enrollment.first_name || ''} ${enrollment.paternal_surname || ''}`;

                let mappedStatus = enrollment.status;
                let badgeModifier = 'pending';
                let badgeLabel = 'Pendiente';

                if (mappedStatus === 'pending_review') {
                  badgeModifier = 'pending';
                  badgeLabel = 'Pendiente';
                } else if (mappedStatus === 'approved') {
                  badgeModifier = 'approved';
                  badgeLabel = 'Aprobado';
                } else if (mappedStatus === 'rejected') {
                  badgeModifier = 'rejected';
                  badgeLabel = 'Rechazado';
                }

                const submittedDate = enrollment.submittedDateFormatted || '—';

                return (
                  <TableRow key={enrollment.id}>
                    <TableCell><span className="enrollments__id">#{enrollment.id}</span></TableCell>
                    <TableCell><strong>{fullName}</strong></TableCell>
                    <TableCell>{enrollment.student_dni || '—'}</TableCell>
                    <TableCell>{enrollment.shift ? enrollment.shift.charAt(0).toUpperCase() + enrollment.shift.slice(1) : '—'}</TableCell>
                    <TableCell>
                      <span className={`enrollments__status-badge enrollments__status-badge--${badgeModifier}`}>
                        {badgeLabel}
                      </span>
                    </TableCell>
                    <TableCell>{submittedDate}</TableCell>
                    <TableCell>
                      <div className="enrollments__item-actions">
                        {enrollment.status === 'pending_review' && (
                          <>
                            <Button variant="success" size="small" onClick={() => handleApprove(enrollment.id)}>Aprobar</Button>
                            <Button variant="danger" size="small" onClick={() => handleReject(enrollment.id)}>Rechazar</Button>
                          </>
                        )}
                        {enrollment.status === 'approved' && (
                          <span className="enrollments__result enrollments__result--approved">Finalizada</span>
                        )}
                        {enrollment.status === 'rejected' && (
                          <div className="enrollments__result enrollments__result--rejected" title={enrollment.rejected_reason}>
                            Rechazada
                          </div>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      )}
    </Card>
  );
};

export default Enrollments;            </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      )}
    </Card>
  );
};

export default Enrollments;