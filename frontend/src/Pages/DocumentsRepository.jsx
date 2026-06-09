import React, { useState, useEffect, useRef } from 'react';
import Card from '../components/Atoms/Card';
import Text from '../components/Atoms/Text';
import Button from '../components/Atoms/Button';
import Input from '../components/Atoms/Input';
import Select from '../components/Atoms/Select';
import Table from '../components/Atoms/Table';
import TableHeader from '../components/Atoms/TableHeader';
import TableRow from '../components/Atoms/TableRow';
import TableCell from '../components/Atoms/TableCell';
import TableBody from '../components/Atoms/TableBody';
import Loading from '../components/Atoms/Loading';
import Modal from '../components/Atoms/Modal';
import documentsService from '../services/documentsService';
import studentsService from '../services/studentsService';
import './DocumentsRepository.css';

const DocumentsRepository = () => {
    const [documents, setDocuments] = useState([]);
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState(null);
    const [showUploadModal, setShowUploadModal] = useState(false);

    // Filters
    const [filterStudent, setFilterStudent] = useState('');
    const [filterType, setFilterType] = useState('');

    // Upload state
    const [uploadData, setUploadData] = useState({
        studentId: '',
        documentType: 'dni',
        file: null
    });

    const fileInputRef = useRef(null);

    useEffect(() => {
        fetchInitialData();
    }, []);

    const fetchInitialData = async () => {
        setLoading(true);
        try {
            const [docsRes, studentsRes] = await Promise.all([
                documentsService.getAll(),
                studentsService.getAll()
            ]);
            setDocuments(docsRes.data || []);
            setStudents(studentsRes.data || studentsRes || []);
        } catch (err) {
            setError('Error al cargar datos. Intente nuevamente.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleUpload = async (e) => {
        e.preventDefault();
        if (!uploadData.file || !uploadData.studentId) {
            alert('Por favor complete todos los campos.');
            return;
        }

        setUploading(true);
        const formData = new FormData();
        formData.append('document', uploadData.file);
        formData.append('student_id', uploadData.studentId);
        formData.append('document_type', uploadData.documentType);

        try {
            await documentsService.upload(formData);
            setShowUploadModal(false);
            setUploadData({ studentId: '', documentType: 'dni', file: null });
            fetchInitialData();
        } catch (err) {
            alert('Error al subir: ' + err.message);
        } finally {
            setUploading(false);
        }
    };

    const handleVerify = async (id) => {
        try {
            await documentsService.verify(id);
            fetchInitialData();
        } catch (err) {
            alert('Error al verificar: ' + err.message);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('¿Está seguro de eliminar este documento?')) return;
        try {
            await documentsService.delete(id);
            fetchInitialData();
        } catch (err) {
            alert('Error al eliminar: ' + err.message);
        }
    };

    const filteredDocs = documents.filter(doc => {
        const matchesStudent = !filterStudent || String(doc.student_id) === filterStudent;
        const matchesType = !filterType || doc.document_type === filterType;
        return matchesStudent && matchesType;
    });

    const docTypes = [
        { value: 'dni', label: 'DNI' },
        { value: 'certificado_vacunas', label: 'Carnet Vacunas' },
        { value: 'certificado_nacimiento', label: 'Partida Nacimiento' },
        { value: 'certificado_medico', label: 'Certificado Médico' },
        { value: 'autorizacion_firmada', label: 'Autorización' },
        { value: 'foto', label: 'Foto Alumno' },
        { value: 'otro', label: 'Otros' }
    ];

    const [showQRModal, setShowQRModal] = useState(false);
    const [qrData, setQrData] = useState({ url: '' });

    const handleShowQR = (studentId, studentName) => {
        const token = localStorage.getItem('token');
        // Use the current host and protocol for the mobile upload URL
        // (Vite already proxies /mobile-upload and /api to the backend)
        const origin = window.location.origin;
        // Construct the mobile upload URL using the current origin
        const mobileUrl = `${origin}/mobile-upload?studentId=${studentId}&token=${token}`;

        setQrData({ url: mobileUrl, studentName });
        setShowQRModal(true);
    };

    if (loading && documents.length === 0) return <Loading message="Cargando repositorio..." />;

    return (
        <div className="documents-repository">
            <header className="documents-repository__header">
                <div className="documents-repository__title-group">
                    <Text variant="h1">Repositorio de Documentos</Text>
                    <Text variant="p" color="tertiary">Gestión centralizada de legajos digitales</Text>
                </div>
                <div className="documents-repository__main-actions">
                    <Button variant="primary" onClick={() => setShowUploadModal(true)}>
                        Subir Documento
                    </Button>
                </div>
            </header>

            <div className="documents-repository__filters">
                <Select
                    label="Estudiante"
                    value={filterStudent}
                    onChange={(e) => setFilterStudent(e.target.value)}
                    options={[
                        { value: '', label: 'Todos los estudiantes' },
                        ...students.map(s => ({ value: String(s.id), label: `${s.first_name} ${s.paternal_surname}` }))
                    ]}
                />
                <Select
                    label="Tipo de Documento"
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                    options={[
                        { value: '', label: 'Todos los tipos' },
                        ...docTypes
                    ]}
                />
            </div>

            <Card className="documents-repository__content">
                <Table striped bordered hover responsive>
                    <TableHeader>
                        <TableRow>
                            <TableCell as="th">Alumno</TableCell>
                            <TableCell as="th">Tipo</TableCell>
                            <TableCell as="th">Archivo</TableCell>
                            <TableCell as="th">Fecha</TableCell>
                            <TableCell as="th">Estado</TableCell>
                            <TableCell as="th">Acciones</TableCell>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredDocs.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan="6" style={{ textAlign: 'center', padding: '2rem' }}>
                                    <Text variant="p" color="tertiary">No hay documentos que coincidan con los filtros.</Text>
                                </TableCell>
                            </TableRow>
                        ) : filteredDocs.map(doc => (
                            <TableRow key={doc.id}>
                                <TableCell>
                                    <div className="documents-repository__student-info">
                                        <strong>{doc.student_name}</strong>
                                        <small>{doc.student_dni}</small>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <span className={`documents-repository__type-badge documents-repository__type-badge--${doc.document_type}`}>
                                        {docTypes.find(t => t.value === doc.document_type)?.label || doc.document_type}
                                    </span>
                                </TableCell>
                                <TableCell>
                                    <a href={`${window.location.origin}${doc.file_path}`} target="_blank" rel="noopener noreferrer" className="documents-repository__link">
                                        {doc.file_name}
                                    </a>
                                </TableCell>
                                <TableCell>{new Date(doc.upload_date).toLocaleDateString()}</TableCell>
                                <TableCell>
                                    {doc.delivery_verified ? (
                                        <span className="documents-repository__status documents-repository__status--verified">
                                            Verificado
                                        </span>
                                    ) : (
                                        <span className="documents-repository__status documents-repository__status--pending">
                                            Pendiente
                                        </span>
                                    )}
                                </TableCell>
                                <TableCell>
                                    <div className="documents-repository__actions">
                                        {!doc.delivery_verified && (
                                            <Button variant="success" size="small" onClick={() => handleVerify(doc.id)}>Verificar</Button>
                                        )}
                                        <Button variant="info" size="small" onClick={() => handleShowQR(doc.student_id, doc.student_name)}>QR</Button>
                                        <Button variant="danger" size="small" onClick={() => handleDelete(doc.id)}>Eliminar</Button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </Card>

            {/* QR Modal */}
            {showQRModal && (
                <Modal
                    isOpen={showQRModal}
                    onClose={() => setShowQRModal(false)}
                    title={`Escanear para subir: ${qrData.studentName}`}
                >
                    <div className="documents-repository__qr-container">
                        <Text variant="p" color="tertiary" style={{ textAlign: 'center', marginBottom: '1rem' }}>
                            Escanea este código con tu celular para abrir la cámara y subir documentos directamente a este alumno.
                        </Text>
                        <div className="documents-repository__qr-image-wrapper">
                            <img
                                src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(qrData.url)}`}
                                alt="QR Code"
                                className="documents-repository__qr-image"
                            />
                        </div>
                        <div className="documents-repository__qr-footer">
                            <Button variant="secondary" onClick={() => setShowQRModal(false)}>Cerrar</Button>
                        </div>
                    </div>
                </Modal>
            )}

            {/* Upload Modal */}
            {showUploadModal && (
                <Modal
                    isOpen={showUploadModal}
                    onClose={() => setShowUploadModal(false)}
                    title="Subir nuevo documento"
                >
                    <form onSubmit={handleUpload} className="documents-repository__upload-form">
                        <Select
                            label="Seleccionar Estudiante"
                            required
                            value={uploadData.studentId}
                            onChange={(e) => setUploadData({ ...uploadData, studentId: e.target.value })}
                            options={[
                                { value: '', label: 'Seleccione un alumno...' },
                                ...students.map(s => ({ value: String(s.id), label: `${s.first_name} ${s.paternal_surname}` }))
                            ]}
                        />
                        <Select
                            label="Tipo de Documento"
                            required
                            value={uploadData.documentType}
                            onChange={(e) => setUploadData({ ...uploadData, documentType: e.target.value })}
                            options={docTypes}
                        />

                        <div className="documents-repository__file-input-wrapper">
                            <label className="documents-repository__file-label">
                                {uploadData.file ? uploadData.file.name : 'Seleccionar o capturar foto'}
                                <input
                                    type="file"
                                    accept="image/*,application/pdf"
                                    capture="environment"
                                    onChange={(e) => setUploadData({ ...uploadData, file: e.target.files[0] })}
                                    className="documents-repository__file-native"
                                />
                            </label>
                            <Text variant="xs" color="tertiary">Formatos: JPG, PNG, PDF. Máx 10MB.</Text>
                        </div>

                        <div className="documents-repository__modal-footer">
                            <Button variant="secondary" onClick={() => setShowUploadModal(false)} type="button">Cancelar</Button>
                            <Button variant="primary" type="submit" disabled={uploading}>
                                {uploading ? 'Subiendo...' : 'Subir'}
                            </Button>
                        </div>
                    </form>
                </Modal>
            )}
        </div>
    );
};

export default DocumentsRepository;
