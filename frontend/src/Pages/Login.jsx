import { useState } from 'react';
import LoginForm from '../components/Molecules/LoginForm';
import Input from '../components/Atoms/Input';
import Button from '../components/Atoms/Button';
import Text from '../components/Atoms/Text';
import './Login.css';

const Login = ({ onLogin }) => {
  const [userType, setUserType] = useState('staff');
  const [isRegistering, setIsRegistering] = useState(false);

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    name: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLoginInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (isRegistering) {
      if (formData.password !== formData.confirmPassword) {
        setError('Las contraseñas no coinciden');
        setLoading(false);
        return;
      }
      if (formData.password.length < 6) {
        setError('La contraseña debe tener al menos 6 caracteres');
        setLoading(false);
        return;
      }
    }

    try {
      const authService = await import('../services/authService');
      let data;

      if (userType === 'staff') {
        data = await authService.default.login({ email: formData.email, password: formData.password });
      } else {
        if (isRegistering) {
          data = await authService.default.registerParent({
            email: formData.email,
            password: formData.password,
            name: formData.name
          });
        } else {
          data = await authService.default.loginParent({ email: formData.email, password: formData.password });
        }
      }

      localStorage.setItem('token', data.token);
      localStorage.setItem('user:v1', JSON.stringify(data.user)); // Added versioning here too

      onLogin(data.user);
    } catch (err) {
      const message = err.payload?.error || err.message || 'Error de conexión con el servidor';
      setError(message);
      console.error('Auth error:', err);
    } finally {
      setLoading(false);
    }
  };

  const toggleUserType = (type) => {
    setUserType(type);
    setIsRegistering(false);
    setError('');
    setFormData({ email: '', password: '', confirmPassword: '', name: '' });
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <header className="login-header">
          <div className="login-logo">🏫</div>
          <Text variant="h1" className="login-title">Kindergarten</Text>
          <Text variant="sm" weight="medium">Gestión Institucional</Text>
        </header>

        <div className="login-type-selector">
          <button
            type="button"
            className={`login-type-btn ${userType === 'staff' ? 'login-type-btn--active' : ''}`}
            onClick={() => toggleUserType('staff')}
          >
            Institución
          </button>
          <button
            type="button"
            className={`login-type-btn ${userType === 'family' ? 'login-type-btn--active' : ''}`}
            onClick={() => toggleUserType('family')}
          >
            Familia
          </button>
        </div>

        <LoginForm onSubmit={handleSubmit} error={error}>
          <Text variant="h3" className="login-form__title" weight="bold">
            {userType === 'staff' ? 'Acceso Personal' : (isRegistering ? 'Crear Cuenta' : 'Acceso Familiar')}
          </Text>

          {isRegistering && (
            <Input
              label="Nombre Completo"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleLoginInputChange}
              required
              placeholder="Juan Pérez"
            />
          )}

          <Input
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleLoginInputChange}
            required
            placeholder="tu@email.com"
          />

          <Input
            label="Contraseña"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleLoginInputChange}
            required
            placeholder="••••••••"
          />

          {isRegistering && (
            <Input
              label="Confirmar Contraseña"
              name="confirmPassword"
              type="password"
              value={formData.confirmPassword}
              onChange={handleLoginInputChange}
              required
              placeholder="••••••••"
            />
          )}

          <Button
            type="submit"
            variant="primary"
            disabled={loading}
            className="login-form__submit"
          >
            {loading ? 'Procesando...' : (isRegistering ? 'Registrarse' : 'Ingresar')}
          </Button>

          {userType === 'family' && (
            <div className="login-footer">
              <button
                type="button"
                className="login-toggle-mode-btn"
                onClick={() => setIsRegistering(!isRegistering)}
              >
                {isRegistering ? '¿Ya tienes cuenta? Inicia Sesión' : '¿No tienes cuenta? Regístrate'}
              </button>
            </div>
          )}
        </LoginForm>
      </div>
    </div>
  );
};

export default Login;
