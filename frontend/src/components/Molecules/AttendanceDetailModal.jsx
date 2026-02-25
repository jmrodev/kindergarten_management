import { useState, useEffect } from 'react';
import Modal from '../Atoms/Modal';
import Button from '../Atoms/Button';
import Input from '../Atoms/Input';
import Textarea from '../Atoms/Textarea';
import Text from '../Atoms/Text';
import './AttendanceDetailModal.css';

const AttendanceDetailModal = ({ isOpen, onClose, onSave, student, currentStatus, initialData, guardians = [] }) => {
    const [status, setStatus] = useState(currentStatus);
    const [details, setDetails] = useState({
        check_in_time: '',
        check_out_time: '',
        check_in_adult: '',
        check_out_adult: '',
        notes: ''
    });

    const [showManualInput, setShowManualInput] = useState(false);

    useEffect(() => {
        if (initialData) {
            setDetails({
                check_in_time: initialData.check_in_time || '',
                check_out_time: initialData.check_out_time || '',
                check_in_adult: initialData.check_in_adult || '',
                check_out_adult: initialData.check_out_adult || '',
                notes: initialData.notes || ''
            });
        } else {
            const now = new Date();
            const timeString = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

            setDetails(prev => ({
                ...prev,
                check_in_time: prev.check_in_time || (currentStatus === 'llegada_tarde' ? timeString : ''),
                check_out_time: prev.check_out_time || (currentStatus === 'retiro_anticipado' ? timeString : '')
            }));
        }
        if (currentStatus) {
            setStatus(currentStatus);
        }
    }, [initialData, currentStatus]);

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(student.id, status, details);
        onClose();
    };

    const handleSelectStatus = (newStatus) => {
        setStatus(newStatus);
        const now = new Date();
        const timeString = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
        setDetails(prev => ({
            ...prev,
            check_in_time: newStatus === 'llegada_tarde' ? (prev.check_in_time || timeString) : prev.check_in_time,
            check_out_time: newStatus === 'retiro_anticipado' ? (prev.check_out_time || timeString) : prev.check_out_time
        }));
    };

    const isSelectionMode = !status || (status !== 'llegada_tarde' && status !== 'retiro_anticipado');

    const handleSelectGuardian = (field, name) => {
        setDetails({ ...details, [field]: name });
        setShowManualInput(false);
    };

    const renderGuardianSelection = (field) => {
        return (
            <div className="attendance-detail-modal__section">
                <Text variant="h4" className="attendance-detail-modal__section-title">Autorizado por:</Text>
                <div className="attendance-detail-modal__guardian-grid">
                    {guardians.map(g => {
                        const fullName = `${g.first_name} ${g.paternal_surname}`;
                        const isSelected = details[field] === fullName;
                        return (
                            <div
                                key={g.id}
                                className={`attendance-detail-modal__guardian-card ${isSelected ? 'attendance-detail-modal__guardian-card--selected' : ''}`}
                                onClick={() => handleSelectGuardian(field, fullName)}
                            >
                                <span className="attendance-detail-modal__guardian-name">{g.first_name} {g.paternal_surname}</span>
                                <span className="attendance-detail-modal__guardian-info">{g.relationship_type || 'Responsable'}</span>
                            </div>
                        );
                    })}
                    <div
                        className={`attendance-detail-modal__guardian-card ${showManualInput ? 'attendance-detail-modal__guardian-card--selected' : ''}`}
                        onClick={() => { setShowManualInput(true); setDetails({ ...details, [field]: '' }); }}
                    >
                        <span className="attendance-detail-modal__guardian-name">Otro / Manual</span>
                        <span className="attendance-detail-modal__guardian-info">Ingresar nombre</span>
                    </div>
                </div>

                {(showManualInput || (details[field] && !guardians.some(g => `${g.first_name} ${g.paternal_surname}` === details[field]))) && (
                    <Input
                        label="Nombre completo del adulto"
                        type="text"
                        placeholder="Escriba el nombre aquí..."
                        value={details[field]}
                        onChange={(e) => setDetails({ ...details, [field]: e.target.value })}
                        required
                    />
                )}
            </div>
        );
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Registro de Asistencia" subtitle={`${student.first_name} ${student.paternal_surname}`} size="md">
            {isSelectionMode ? (
                <div className="attendance-detail-modal__selection-view">
                    <Text variant="p" className="attendance-detail-modal__selection-text">
                        Indique el tipo de registro especial:
                    </Text>
                    <Button
                        variant="warning"
                        onClick={() => handleSelectStatus('llegada_tarde')}
                    >
                        ⏱️ Registrar Llegada Tarde
                    </Button>
                    <Button
                        variant="primary"
                        onClick={() => handleSelectStatus('retiro_anticipado')}
                    >
                        🏃 Registrar Retiro Anticipado
                    </Button>
                    <Button
                        variant="secondary"
                        onClick={onClose}
                    >
                        Cancelar
                    </Button>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="attendance-detail-modal__form">
                    <div className={`attendance-detail-modal__status-indicator ${status === 'llegada_tarde' ? 'attendance-detail-modal__status-indicator--late' : 'attendance-detail-modal__status-indicator--early'}`}>
                        {status === 'llegada_tarde' ? 'Registro: Llegada Tarde' : 'Registro: Retiro Anticipado'}
                    </div>

                    <div className="attendance-detail-modal__fields">
                        <Input
                            label={status === 'llegada_tarde' ? "Hora de Entrada" : "Hora de Salida"}
                            type="time"
                            value={status === 'llegada_tarde' ? details.check_in_time : details.check_out_time}
                            onChange={(e) => setDetails({
                                ...details,
                                [status === 'llegada_tarde' ? 'check_in_time' : 'check_out_time']: e.target.value
                            })}
                            required
                        />

                        {renderGuardianSelection(status === 'llegada_tarde' ? 'check_in_adult' : 'check_out_adult')}

                        <Textarea
                            label="Observaciones (opcional)"
                            placeholder="Ingrese notas sobre el registro..."
                            rows="3"
                            value={details.notes}
                            onChange={(e) => setDetails({ ...details, notes: e.target.value })}
                        />
                    </div>

                    <div className="attendance-detail-modal__footer">
                        <Button
                            variant="secondary"
                            onClick={() => setStatus(null)}
                            className="attendance-detail-modal__back-btn"
                        >
                            Volver
                        </Button>
                        <Button variant="secondary" onClick={onClose}>
                            Cancelar
                        </Button>
                        <Button variant="primary" type="submit">
                            Confirmar Registro
                        </Button>
                    </div>
                </form>
            )}
        </Modal>
    );
};

export default AttendanceDetailModal;
