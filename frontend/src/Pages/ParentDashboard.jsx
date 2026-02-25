import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Atoms/Card';
import Button from '../components/Atoms/Button';
import Text from '../components/Atoms/Text';
import Loading from '../components/Atoms/Loading';
import DataCardList from '../components/Organisms/DataCardList';
import api from '../utils/api';
import './ParentDashboard.css';

const ParentDashboard = () => {
    const navigate = useNavigate();
    const [children, setChildren] = useState([]);
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState(null);

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        fetchChildren();
    }, []);

    const fetchChildren = async () => {
        try {
            const response = await api.get('/api/parent-portal/my-children');
            setChildren(response.children || []);
        } catch (error) {
            console.error('Error fetching children:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleRegisterClick = () => {
        navigate('/parent/register');
    };

    const handleChildClick = (child) => {
        console.log('Clicked child:', child);
    };

    return (
        <div className="parent-dashboard">
            <div className="parent-dashboard__header">
                <div className="parent-dashboard__welcome-section">
                    <Text variant="h2">Bienvenido, {user?.name || 'Familia'}</Text>
                    <Text variant="p" className="text-secondary">Panel de gestión familiar</Text>
                </div>
                <Button variant="primary" onClick={handleRegisterClick}>
                    Inscribir Alumno
                </Button>
            </div>

            <Card title="Mis Hijos">
                {loading ? (
                    <Loading message="Cargando información..." />
                ) : children.length > 0 ? (
                    <DataCardList
                        items={children}
                        title="Mis Hijos"
                        itemTitleKey="nombre"
                        itemSubtitleKey="apellidoPaterno"
                        onItemSelect={handleChildClick}
                        fields={[
                            { label: 'DNI', key: 'dni' },
                            { label: 'Fecha Nacimiento', key: 'fechaNacimiento', type: 'date' },
                            { label: 'Sala', key: 'sala.nombre' },
                            { label: 'Estado', key: 'estado' },
                            { label: 'Obra Social', key: 'obraSocial' },
                            { label: 'Grupo Sanguíneo', key: 'grupoSanguineo' }
                        ]}
                    />
                ) : (
                    <div className="parent-dashboard__empty">
                        <Text variant="p" className="parent-dashboard__empty-text">
                            No tienes ningún alumno registrado o en proceso de inscripción.
                        </Text>
                        <Button variant="secondary" onClick={handleRegisterClick}>
                            Comenzar Inscripción
                        </Button>
                    </div>
                )}
            </Card>
        </div>
    );
};

export default ParentDashboard;
