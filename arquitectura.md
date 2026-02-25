# Arquitectura del Proyecto - Gestión de Jardín de Infantes

## Principios Fundamentales

### 1. DRY (Don't Repeat Yourself)
- **No repetir código**: Extraer lógica común en funciones/componentes reutilizables.
- **Centralizar configuraciones**: Variables, constantes y configuraciones en un solo lugar.
- **Reutilizar componentes**: Crear componentes genéricos y parametrizables.

### 2. BEM CSS (Block Element Modifier)
- **Nomenclatura estricta**: `block__element--modifier`
- **Ejemplos**:
  ```css
  .student-card { }                    /* Block */
  .student-card__header { }            /* Element */
  .student-card__status--active { }    /* Modifier */
  ```
- **NO usar**: camelCase, PascalCase, o nombres genéricos en CSS.

### 3. Atomic Design
- **Estructura de componentes**:
  ```
  Atoms/       → Componentes básicos (Button, Input, Badge, Icon)
  Molecules/   → Combinación de átomos (SearchBar, FormField)
  Organisms/   → Secciones complejas (StudentList, AttendanceTable)
  Pages/       → Páginas completas
  ```
- **Uso Obligatorio de Átomos**: Todos los botones deben usar el componente `<Button />` y todos los iconos deben usar el componente `<Icon />`. PROHIBIDO usar emojis o elementos nativos (como `<button>` o `<span>` con clases de iconos) directamente para estos propósitos.

### 4. NO Tailwind CSS
- **Solo CSS vanilla/puro**.
- **Cada componente tiene su propio archivo CSS**.
- **Variables CSS para temas**: Usar `var(--color-primary)` en lugar de valores hardcoded.
- **Mantenimiento**: Revisar periódicamente `index.css` y extraer estilos específicos a sus respectivos componentes para evitar colisiones y mantener la modularidad.
- **CSS Compartido**: Si un estilo o clase CSS se utiliza en más de una página, componente o átomo, DEBE estar en `index.css` (o en un archivo de utilidades global importado allí).
- **PROHIBIDO usar `!important`**: Nunca utilizar `!important` para sobrescribir estilos.

### 5. Arquitectura de Capas
- **Frontend**:
  ```
  Components/  → Presentación (View)
  Pages/       → Páginas de la aplicación
  hooks/       → Lógica de UI y estado (Controller-like)
  services/    → Llamadas a API (Model data fetching)
  ```
- **Backend**:
  ```
  routes/      → Definición de rutas HTTP
  controllers/ → Manejo de peticiones y respuestas
  repositories/→ Consultas directas a la base de datos
  models/      → Definiciones de esquemas/entidades
  services/    → Lógica de negocio compleja
  ```

### 6. Un Componente = Un CSS
- **Regla estricta**: Cada archivo `.jsx` tiene su correspondiente `.css`.
- **Ejemplo**:
  ```
  StudentCard.jsx
  StudentCard.css
  ```
- **NO usar**: CSS inline, styled-components, o CSS-in-JS.

## Estructura del Proyecto

```
kindergarten_management/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Atoms/
│   │   │   ├── Molecules/
│   │   │   └── Organisms/
│   │   ├── Pages/
│   │   ├── hooks/
│   │   ├── context/
│   │   ├── services/
│   │   └── utils/
│   └── public/
├── backend/
│   ├── routes/
│   │   ├── studentRoutes.js
│   │   ├── enrollmentRoutes.js
│   │   └── attendanceRoutes.js
│   ├── controllers/
│   │   ├── StudentController.js
│   │   └── EnrollmentController.js
│   ├── repositories/
│   │   ├── StudentRepository.js
│   │   └── EnrollmentRepository.js
│   ├── models/
│   ├── services/
│   ├── middleware/
│   └── utils/
└── db/
    └── init_db.sql
```

## Reglas de Herramientas de IA
- **Browser Tool**: NO utilizar la herramienta `browser` para observar la aplicación. Es un proceso lento. En su lugar, solicitar al usuario que describa lo que observa o pedir información específica.

## Reglas de Código

### Frontend (React)

#### Componentes
```jsx
// ✅ CORRECTO
import React from 'react';
import './StudentCard.css';

const StudentCard = ({ student }) => {
    return (
        <div className="student-card">
            <h3 className="student-card__name">{student.name}</h3>
            <span className="student-card__status student-card__status--active">
                Activo
            </span>
        </div>
    );
};

export default StudentCard;
```

#### CSS (BEM)
```css
/* ✅ CORRECTO */
.student-card { }
.student-card__name { }
.student-card__status { }
.student-card__status--active { }

/* ❌ INCORRECTO */
.studentCard { }              /* NO camelCase */
.table { }                    /* NO nombres genéricos */
.status-active { }            /* NO guiones simples para modificadores */
```

### Backend (Node.js/Express)

#### Repositorios (Acceso a Datos)
```javascript
// ✅ CORRECTO
const pool = require('../db');

exports.findAll = async () => {
    const [rows] = await pool.query('SELECT * FROM students');
    return rows;
};
```

#### Controladores
```javascript
// ✅ CORRECTO
const repository = require('../repositories/StudentRepository');

exports.getAllStudents = async (req, res) => {
    try {
        const students = await repository.findAll();
        res.json(students);
    } catch (err) {
        res.status(500).json({ error: 'Error del servidor' });
    }
};
```

## Convenciones de Nombres

### Archivos
- **Componentes React**: `PascalCase.jsx` (ej: `EnrollmentForm.jsx`)
- **CSS**: `PascalCase.css` o `kebab-case.css` (Preferir consistencia con el componente)
- **Controllers/Repositories**: `PascalCase.js` (ej: `StudentController.js`)
- **Services/Utils**: `camelCase.js`

### Base de Datos
- **Tablas**: `snake_case` plural (ej: `students`, `guardians`)
- **Columnas**: `snake_case` (ej: `first_name`, `birth_date`)

## Reglas de Negocio

### Inscripciones y Documentación
- **Estado de Inscripción**: Una inscripción solo se considera "Completa" cuando todos los documentos requeridos (DNI, Vacunas, etc.) han sido cargados y validados.
- **Validación de Edad**: El sistema debe validar que el estudiante tenga la edad correspondiente para la sala a la que se inscribe al momento del inicio del ciclo lectivo.

## Checklist de Revisión
- [ ] ¿Sigue BEM CSS?
- [ ] ¿Cada componente tiene su CSS?
- [ ] ¿Usa los átomos `<Button />` e `<Icon />`?
- [ ] ¿No usa Tailwind?
- [ ] ¿No hay código repetido (DRY)?
- [ ] ¿Sigue la estructura de carpetas `backend/` y `frontend/`?
- [ ] ¿Los nombres son consistentes (PascalCase para componentes, snake_case para DB)?

---
**Última actualización**: 2026-02-25
**Mantenedor**: Equipo de Desarrollo
