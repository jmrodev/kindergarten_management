import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import documentsService from '../services/documentsService';
import Text from '../components/Atoms/Text';
import Button from '../components/Atoms/Button';
import Card from '../components/Atoms/Card';
import Loading from '../components/Atoms/Loading';
import './MobileUpload.css';

const MobileUpload = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const studentId = searchParams.get('studentId');
    const docType = searchParams.get('type') || 'otro';
    const token = searchParams.get('token');

    const [uploading, setUploading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState(null);
    const [fileName, setFileName] = useState('');

    useEffect(() => {
        // Auto-authenticate with token from URL if provided
        if (token) {
            localStorage.setItem('token', token);
        } else if (!localStorage.getItem('token')) {
            setError('No se encontró sesión activa. Por favor, logueate o escanea el QR nuevamente.');
        }
    }, [token]);

    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setFileName(file.name);
        setUploading(true);
        setError(null);

        const formData = new FormData();
        formData.append('document', file);
        formData.append('student_id', studentId);
        formData.append('document_type', docType);

        try {
            await documentsService.upload(formData);
            setSuccess(true);
        } catch (err) {
            setError('Error al subir el archivo: ' + err.message);
        } finally {
            setUploading(false);
        }
    };

    if (success) {
        return (
            <div className="mobile-upload mobile-upload--success">
                <div className="mobile-upload__status-icon">✓</div>
                <Text variant="h2">¡Subida Exitosa!</Text>
                <Text variant="p">El documento se ha guardado correctamente en el legajo.</Text>
                <Button variant="primary" onClick={() => setSuccess(false)}>Subir otro</Button>
            </div>
        );
    }

    return (
        <div className="mobile-upload">
            <Card className="mobile-upload__card">
                <Text variant="h2">Subir Documento</Text>
                <Text variant="p" color="tertiary">Captura o selecciona la foto del documento</Text>

                {error && <div className="mobile-upload__error">{error}</div>}

                <div className="mobile-upload__actions">
                    <label className="mobile-upload__capture-btn">
                        {uploading ? 'Subiendo...' : 'SACAR FOTO / SUBIR'}
                        <input
                            type="file"
                            accept="image/*"
                            capture="environment"
                            onChange={handleFileChange}
                            disabled={uploading}
                            style={{ display: 'none' }}
                        />
                    </label>
                    {fileName && !uploading && <Text variant="xs">Archivo: {fileName}</Text>}
                </div>

                {uploading && <Loading message="Subiendo documento..." />}
            </Card>

            <footer className="mobile-upload__footer">
                <Text variant="xs" color="tertiary">Jardín Zarini - Sistema de Gestión</Text>
            </footer>
        </div>
    );
};

export default MobileUpload;
