import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import dashboardService from '../services/dashboardService';
import Card from '../components/Atoms/Card';
import Text from '../components/Atoms/Text';
import Button from '../components/Atoms/Button';
import Loading from '../components/Atoms/Loading';
import './Dashboard.css';

const Dashboard = () => {
  const [stats, setStats] = useState({
    activeStudents: 0,
    classroomStats: [],
    totalStaff: 0,
    pendingEnrollments: 0,
    pendingReviews: 0,
    birthdays: { today: [], week: [], month: [] }
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const user = JSON.parse(localStorage.getItem('user'));
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await dashboardService.getStats();
        setStats(data);
      } catch (err) {
        console.error('Error loading stats:', err);
        setError('No se pudieron cargar las estadísticas.');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Buenos días';
    if (hour < 18) return 'Buenas tardes';
    return 'Buenas noches';
  };

  if (loading) return <Loading message="Cargando panel de control..." />;

  return (
    <div className="dashboard">
      <header className="dashboard__header">
        <Text variant="h1" className="dashboard__title">
          {getGreeting()}, {user?.firstName || 'Usuario'}
        </Text>
        <Text variant="p" className="dashboard__subtitle">
          Bienvenido al panel de gestión del Jardín de Infantes.
        </Text>
      </header>

      {error && <div className="alert alert-danger">{error}</div>}

      <section className="dashboard__stats">
        <div className="stat-card stat-card--blue">
          <div className="stat-card__icon">🎓</div>
          <div className="stat-card__content">
            <div className="stat-card__label">Alumnos Activos</div>
            <div className="stat-card__value">{stats.activeStudents}</div>
          </div>
        </div>

        <div className="stat-card stat-card--green">
          <div className="stat-card__icon">👥</div>
          <div className="stat-card__content">
            <div className="stat-card__label">Personal</div>
            <div className="stat-card__value">{stats.totalStaff}</div>
          </div>
        </div>

        <div className="stat-card stat-card--orange">
          <div className="stat-card__icon">📝</div>
          <div className="stat-card__content">
            <div className="stat-card__label">Inscripciones</div>
            <div className="stat-card__value">{stats.pendingEnrollments}</div>
          </div>
        </div>

        <div className="stat-card stat-card--purple">
          <div className="stat-card__icon">📋</div>
          <div className="stat-card__content">
            <div className="stat-card__label">Pendientes</div>
            <div className="stat-card__value">{(stats.pendingReviews || 0) + (stats.studentsWithPendingDocs || 0)}</div>
          </div>
        </div>
      </section>

      <div className="dashboard__sections">
        <div className="dashboard__main-col">
          <section className="birthday-section">
            <Text variant="h2">🎉 Cumpleaños</Text>
            <div className="birthday-grid">
              <Card title="Hoy" className="birthday-card">
                {stats.birthdays?.today?.length > 0 ? (
                  <ul className="birthday-list">
                    {stats.birthdays.today.map((s, idx) => (
                      <li key={idx} className="birthday-item">
                        <span className="birthday-item__name">{s.first_name} {s.paternal_surname}</span>
                        <span className="birthday-item__date">¡Hoy! 🎂</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <Text variant="p" className="text-secondary">No hay cumpleaños hoy</Text>
                )}
              </Card>

              <Card title="Esta Semana" className="birthday-card">
                {stats.birthdays?.week?.length > 0 ? (
                  <ul className="birthday-list">
                    {stats.birthdays.week.map((s, idx) => (
                      <li key={idx} className="birthday-item">
                        <span className="birthday-item__name">{s.first_name} {s.paternal_surname}</span>
                        <span className="birthday-item__date">
                          {new Date(s.birth_date).getDate()}/{new Date(s.birth_date).getMonth() + 1}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <Text variant="p" className="text-secondary">Sin más cumpleaños esta semana</Text>
                )}
              </Card>
            </div>
          </section>

          <section className="quick-actions">
            <Text variant="h2">Acciones Rápidas</Text>
            <div className="quick-actions__grid">
              <Button variant="secondary" onClick={() => navigate('/students')} className="quick-action-btn">
                👤 Ver Estudiantes
              </Button>
              <Button variant="secondary" onClick={() => navigate('/enrollments')} className="quick-action-btn">
                📄 Gestionar Inscripciones
              </Button>
              <Button variant="secondary" onClick={() => navigate('/attendance')} className="quick-action-btn">
                📅 Tomar Asistencia
              </Button>
            </div>
          </section>
        </div>

        <div className="dashboard__side-col">
          <Card title="Estado del Sistema">
            <div className="system-info__item">
              <span>Actualización:</span>
              <strong>{new Date().toLocaleDateString()}</strong>
            </div>
            <div className="system-info__item">
              <span>Versión:</span>
              <strong>1.0.0</strong>
            </div>
            <div className="system-info__item">
              <span>Conexión:</span>
              <span className="status-online">● Estable</span>
            </div>
          </Card>

          {stats.classroomStats && stats.classroomStats.length > 0 && (
            <Card title="Distribución por Salones" style={{ marginTop: '1.5rem' }}>
              <div className="classroom-stats">
                {stats.classroomStats.map(c => (
                  <div key={c.id} className="classroom-stats__row">
                    <span className="classroom-stats__name">{c.name}</span>
                    <div className="classroom-stats__values">
                      <strong>{c.total}</strong>
                      <span title="Varones">👦 {c.M}</span>
                      <span title="Mujeres">👧 {c.F}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
