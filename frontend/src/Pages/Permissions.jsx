import { useState, useEffect } from 'react';
import Card from '../components/Atoms/Card';
import Text from '../components/Atoms/Text';
import Loading from '../components/Atoms/Loading';
import ErrorMessage from '../components/Atoms/ErrorMessage';
import api from '../utils/api';
import './Permissions.css';

const Permissions = () => {
    const [permissions, setPermissions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [expandedRoles, setExpandedRoles] = useState({});
    const [expandedModules, setExpandedModules] = useState({});

    useEffect(() => {
        fetchPermissions();
    }, []);

    const fetchPermissions = async () => {
        try {
            const response = await api.get('/api/permissions');
            setPermissions(Array.isArray(response) ? response : (response.data || []));
        } catch (err) {
            console.error('Error fetching permissions:', err);
            setError('Error al cargar permisos.');
        } finally {
            setLoading(false);
        }
    };

    const toggleRole = (roleName) => {
        setExpandedRoles(prev => ({ ...prev, [roleName]: !prev[roleName] }));
    };

    const toggleModule = (roleName, moduleName) => {
        const key = `${roleName}-${moduleName}`;
        setExpandedModules(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const processData = () => {
        const tree = {};
        permissions.forEach(p => {
            if (!tree[p.role_name]) tree[p.role_name] = {};
            if (!tree[p.role_name][p.module_name]) tree[p.role_name][p.module_name] = [];

            tree[p.role_name][p.module_name].push({
                action: p.action_name,
                key: p.action_key,
                granted: p.has_permission
            });
        });
        return tree;
    };

    if (loading) return <Loading message="Cargando árbol de permisos..." />;
    if (error) return <ErrorMessage message={error} />;

    const treeData = processData();

    return (
        <Card className="permissions">
            <Text variant="h1">Configuración - Visor de Permisos BDD</Text>
            <Text variant="p" className="text-secondary" style={{ marginBottom: '1.5rem' }}>
                Explora los permisos asignados en vivo en la base de datos haciendo clic en cada rol y módulo.
            </Text>

            <div className="permissions-tree">
                {Object.entries(treeData).map(([roleName, modules]) => (
                    <div key={roleName} className="permissions-role-node">
                        <div
                            className="permissions-role-header"
                            onClick={() => toggleRole(roleName)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                    toggleRole(roleName);
                                }
                            }}
                            role="button"
                            tabIndex="0"
                            aria-expanded={!!expandedRoles[roleName]}
                        >
                            <span className="permissions-role-icon">
                                {expandedRoles[roleName] ? '○' : '•'}
                            </span>
                            Rol: {roleName}
                            <span className="permissions-role-count">
                                {Object.keys(modules).length} módulos
                            </span>
                        </div>

                        {expandedRoles[roleName] && (
                            <div className="permissions-module-list">
                                {Object.entries(modules).map(([moduleName, actions]) => {
                                    const moduleKey = `${roleName}-${moduleName}`;
                                    const isExpanded = expandedModules[moduleKey];
                                    return (
                                        <div key={moduleKey} className="permissions-module-node">
                                            <div
                                                className={`permissions-module-header ${isExpanded ? 'permissions-module-header--expanded' : ''}`}
                                                onClick={() => toggleModule(roleName, moduleName)}
                                                onKeyDown={(e) => {
                                                    if (e.key === 'Enter' || e.key === ' ') {
                                                        toggleModule(roleName, moduleName);
                                                    }
                                                }}
                                                role="button"
                                                tabIndex="0"
                                            >
                                                <span className="permissions-module-arrow">
                                                    {isExpanded ? '▼' : '▶'}
                                                </span>
                                                <strong className="permissions-module-title">{moduleName}</strong>

                                                <span className="permissions-module-summary">
                                                    {actions.filter(a => a.granted).length} / {actions.length} activos
                                                </span>
                                            </div>

                                            {isExpanded && (
                                                <div className="permissions-actions-grid">
                                                    {actions.map((act, idx) => (
                                                        <div key={idx} className={`permissions-action-card ${act.granted ? 'permissions-action-card--granted' : 'permissions-action-card--denied'}`}>
                                                            <span className="permissions-action-icon">{act.granted ? '✓' : '×'}</span>
                                                            <div className={`permissions-action-text ${act.granted ? 'permissions-action-text--granted' : 'permissions-action-text--denied'}`}>
                                                                {act.action} <span className="permissions-action-key">({act.key})</span>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </Card>
    );
};

export default Permissions;
