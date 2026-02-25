import React, { useState, useEffect } from 'react';
import Card from '../Atoms/Card';
import Text from '../Atoms/Text';
import Button from '../Atoms/Button';
import './MobileAttendance.css';

const MobileAttendance = ({
  classrooms,
  students,
  attendanceRecords,
  selectedClassroom,
  setSelectedClassroom,
  selectedDate,
  setSelectedDate,
  onSetStatus,
  onSave,
  hasChanges,
  saving,
  viewMode,
  onToggleViewMode
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isWizardActive, setIsWizardActive] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [showPresent, setShowPresent] = useState(false);

  useEffect(() => {
    if (viewMode === 'view') {
      setIsWizardActive(false);
      setShowSummary(false);
    }
  }, [viewMode]);

  useEffect(() => {
    setCurrentIndex(0);
    setIsWizardActive(false);
    setShowSummary(false);
  }, [selectedClassroom]);

  const handleStart = () => {
    setCurrentIndex(0);
    setIsWizardActive(true);
    setShowSummary(false);
  };

  const handleMark = (status) => {
    const student = students[currentIndex];
    if (student) {
      onSetStatus(student.id, status);
      setTimeout(() => {
        if (currentIndex < students.length - 1) {
          setCurrentIndex(prev => prev + 1);
        } else {
          setShowSummary(true);
        }
      }, 150);
    }
  };

  const handlePrev = () => {
    if (showSummary) {
      setShowSummary(false);
      setCurrentIndex(students.length - 1);
    } else if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const currentStudent = students[currentIndex];

  if (isWizardActive && showSummary) {
    const presentStudents = students.filter(s => {
      const st = attendanceRecords[s.id];
      return st === 'presente' || st === 'llegada_tarde' || st === 'retiro_anticipado';
    });
    const absentStudents = students.filter(s => attendanceRecords[s.id] === 'ausente');
    const pendingStudents = students.filter(s => !attendanceRecords[s.id]);

    const presentCount = presentStudents.length;
    const absentCount = absentStudents.length;
    const pendingCount = pendingStudents.length;

    return (
      <div className="mobile-attendance mobile-attendance__summary">
        <Text variant="h2" className="mobile-attendance__title">Resumen de Asistencia</Text>

        <Card className="mobile-attendance__stats">
          <div className="mobile-attendance__stat mobile-attendance__stat--present">
            <Text variant="h1">{presentCount}</Text>
            <Text>Presentes</Text>
          </div>
          <div className="mobile-attendance__stat mobile-attendance__stat--absent">
            <Text variant="h1">{absentCount}</Text>
            <Text>Ausentes</Text>
          </div>
          {pendingCount > 0 && (
            <div className="mobile-attendance__pending-warning">
              <Text>{pendingCount} Sin Marcar</Text>
            </div>
          )}
        </Card>

        <div className="mobile-attendance__list">
          {pendingCount > 0 && (
            <div className="mobile-attendance__list-section">
              <Text className="mobile-attendance__list-title mobile-attendance__list-title--pending">Sin Marcar ({pendingCount})</Text>
              <ul className="mobile-attendance__items">
                {pendingStudents.map(s => (
                  <li key={s.id} className="mobile-attendance__item">{s.paternal_surname} {s.first_name}</li>
                ))}
              </ul>
            </div>
          )}

          {absentCount > 0 && (
            <div className="mobile-attendance__list-section">
              <Text className="mobile-attendance__list-title mobile-attendance__list-title--absent">Ausentes ({absentCount})</Text>
              <ul className="mobile-attendance__items">
                {absentStudents.map(s => (
                  <li key={s.id} className="mobile-attendance__item">{s.paternal_surname} {s.first_name}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="mobile-attendance__footer">
          <Button variant="secondary" onClick={handlePrev} style={{ flex: 1 }}>
            Volver
          </Button>
          <Button
            variant="primary"
            onClick={async () => {
              await onSave();
              setIsWizardActive(false);
              setShowSummary(false);
            }}
            disabled={!hasChanges || saving}
            style={{ flex: 1 }}
          >
            {saving ? 'Guardando...' : 'Guardar Todo'}
          </Button>
        </div>
      </div>
    );
  }

  if (isWizardActive && currentStudent) {
    return (
      <div className="mobile-attendance__wizard">
        <div className="mobile-attendance__wizard-header">
          <Button variant="secondary" size="small" onClick={() => setIsWizardActive(false)}>Salir</Button>
          <Text>{currentIndex + 1} / {students.length}</Text>
        </div>

        <Card className="mobile-attendance__wizard-card">
          <div className="mobile-attendance__student-name">
            <Text variant="h2">
              {currentStudent.paternal_surname} {currentStudent.maternal_surname}
            </Text>
            <Text variant="h3" style={{ color: '#555' }}>
              {currentStudent.first_name}
            </Text>
          </div>

          <div className="mobile-attendance__student-meta">
            <Text variant="small">DNI: {currentStudent.dni || '-'}</Text>
            <Text variant="small" style={{ display: 'block', marginTop: '0.5rem', fontWeight: 'bold' }}>
              {currentStudent.street || ''} {currentStudent.number || ''}, {currentStudent.city || ''}
            </Text>
          </div>

          <div className="mobile-attendance__actions">
            <Button
              variant="primary"
              onClick={() => handleMark('presente')}
              className="mobile-attendance__btn-present"
            >
              PRESENTE
            </Button>

            <div className="mobile-attendance__exception-actions">
              <Button
                variant="secondary"
                onClick={() => handleMark('llegada_tarde')}
              >
                Llegada Tarde
              </Button>
              <Button
                variant="secondary"
                onClick={() => handleMark('retiro_anticipado')}
              >
                Retiro Ant.
              </Button>
            </div>
          </div>
        </Card>

        <div className="mobile-attendance__nav">
          <Button
            variant="secondary"
            onClick={handlePrev}
            disabled={currentIndex === 0}
          >
            Anterior
          </Button>
          <Button
            variant="secondary"
            onClick={() => {
              if (currentIndex < students.length - 1) setCurrentIndex(prev => prev + 1);
              else setShowSummary(true);
            }}
          >
            Saltar (Ausente)
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="mobile-attendance__main">
      <div className="mobile-attendance__header-row">
        <Text variant="h1">Asistencia</Text>
        <Button
          variant="secondary"
          onClick={onToggleViewMode}
          size="small"
          style={{ width: '100%', marginTop: '0.5rem' }}
        >
          {viewMode === 'register' ? 'Ver Lista' : 'Modo Registro'}
        </Button>
      </div>

      <div className="mobile-attendance__controls">
        <select
          value={selectedClassroom || ''}
          onChange={(e) => setSelectedClassroom(Number(e.target.value))}
          className="select-field"
        >
          {classrooms.map(room => (
            <option key={room.id} value={room.id}>{room.name || `Sala ${room.id}`}</option>
          ))}
        </select>
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="input-field"
        />
      </div>

      {viewMode === 'register' ? (
        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <Text style={{ marginBottom: '1rem', display: 'block' }}>{students.length} Estudiantes cargados</Text>
          <Button
            variant="primary"
            onClick={handleStart}
            style={{ width: '100%', padding: '1rem', fontSize: '1.2rem' }}
          >
            COMENZAR TOMA DE ASISTENCIA
          </Button>
        </div>
      ) : (
        <div className="mobile-attendance__list-view">
          <div className="mobile-attendance__toggle-view">
            <button
              className="mobile-attendance__toggle-btn"
              onClick={() => setShowPresent(!showPresent)}
            >
              {showPresent ? 'Ocultar Presentes' : 'Ver Presentes Ocultos'}
            </button>
          </div>

          {students
            .filter(student => {
              if (showPresent) return true;
              const status = attendanceRecords[student.id];
              return status !== 'presente' && status !== 'llegada_tarde' && status !== 'retiro_anticipado';
            })
            .map(student => {
              const status = attendanceRecords[student.id];
              const getStatusClass = (st) => {
                if (st === 'presente') return 'mobile-attendance__status--present';
                if (st === 'ausente') return 'mobile-attendance__status--absent';
                if (st === 'llegada_tarde') return 'mobile-attendance__status--late';
                if (st === 'retiro_anticipado') return 'mobile-attendance__status--early';
                return 'mobile-attendance__status--none';
              };

              let statusLabel = status ? status.replace('_', ' ').toUpperCase() : 'SIN REGISTRO';
              if (status === 'llegada_tarde') statusLabel = 'LLEGADA TARDE';
              if (status === 'retiro_anticipado') statusLabel = 'RETIRO ANTICIPADO';

              return (
                <Card key={student.id} className="mobile-attendance__list-card">
                  <div>
                    <Text style={{ fontWeight: 'bold' }}>{student.paternal_surname} {student.first_name}</Text>
                    <Text variant="small" style={{ color: '#666' }}>{student.street} {student.number}</Text>
                  </div>
                  <div className={`mobile-attendance__status-badge ${getStatusClass(status)}`}>
                    {statusLabel}
                  </div>
                </Card>
              )
            })}

          {!showPresent && students.some(s => {
            const st = attendanceRecords[s.id];
            return st === 'presente' || st === 'llegada_tarde' || st === 'retiro_anticipado';
          }) && (
              <div style={{ textAlign: 'center', marginTop: '10px', color: '#999', fontSize: '0.9rem' }}>
                Se ocultaron los alumnos presentes.
              </div>
            )}
        </div>
      )}
    </div>
  );
};

export default MobileAttendance;