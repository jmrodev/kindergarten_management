const { AppError } = require('../middleware/errorHandler');

class StudentValidator {
  static validateForCreate(studentData) {
    const errors = [];

    // Validaciones requeridas
    if (!studentData.first_name || (typeof studentData.first_name === 'string' && studentData.first_name.trim() === '')) {
      errors.push('Nombre es requerido');
    }

    if (!studentData.paternal_surname || (typeof studentData.paternal_surname === 'string' && studentData.paternal_surname.trim() === '')) {
      errors.push('Apellido paterno es requerido');
    }

    // Validar formato de fecha si se proporciona
    if (studentData.birth_date) {
      const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
      if (!dateRegex.test(studentData.birth_date)) {
        errors.push('Fecha de nacimiento inválida. Formato esperado: YYYY-MM-DD');
      }
    }

    // Validar DNI si se proporciona
    if (studentData.dni) {
      const dniStr = String(studentData.dni).trim();
      if (dniStr.length < 6 || dniStr.length > 15) {
        errors.push('DNI inválido. Debe tener entre 6 y 15 caracteres');
      }
    }

    // Validar campo status
    const validStatus = ['preinscripto', 'pendiente', 'approved', 'sorteo', 'inscripto', 'activo', 'inactivo', 'egresado', 'rechazado'];
    if (studentData.status && !validStatus.includes(studentData.status)) {
      errors.push(`Estado inválido. Valores válidos: ${validStatus.join(', ')}`);
    }

    // Validar vaccination_status
    const validVaccinationStatus = ['completo', 'incompleto', 'pendiente', 'no_informado'];
    if (studentData.vaccination_status && !validVaccinationStatus.includes(studentData.vaccination_status)) {
      errors.push(`Estado de vacunación inválido. Valores válidos: ${validVaccinationStatus.join(', ')}`);
    }

    // Validar blood_type
    const validBloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'No informado'];
    if (studentData.blood_type && !validBloodTypes.includes(studentData.blood_type)) {
      errors.push(`Grupo sanguíneo inválido. Valores válidos: ${validBloodTypes.join(', ')}`);
    }

    // Validar guardians array
    if (studentData.guardians && Array.isArray(studentData.guardians)) {
      studentData.guardians.forEach((g, index) => {
        const hasFirstName = g.first_name && String(g.first_name).trim() !== '';
        const hasLastName = g.paternal_surname && String(g.paternal_surname).trim() !== '';
        const hasDni = g.dni && String(g.dni).trim() !== '';

        if (!hasFirstName || !hasLastName || !hasDni) {
          errors.push(`Guardián #${index + 1}: Nombre, Apellido y DNI son requeridos`);
        }
      });
    }

    if (errors.length > 0) {
      throw new AppError(`Errores de validación: ${errors.join('; ')}`, 400);
    }

    return true;
  }

  static validateForUpdate(studentData, studentId) {
    const errors = [];

    // Validar formato de fecha si se proporciona
    if (studentData.birth_date) {
      const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
      if (!dateRegex.test(studentData.birth_date)) {
        errors.push('Fecha de nacimiento inválida. Formato esperado: YYYY-MM-DD');
      }
    }

    // Validar DNI si se proporciona
    if (studentData.dni) {
      const dniStr = String(studentData.dni).trim();
      if (dniStr.length < 6 || dniStr.length > 15) {
        errors.push('DNI inválido. Debe tener entre 6 y 15 caracteres');
      }
    }

    // Validar campo status
    const validStatus = ['preinscripto', 'pendiente', 'approved', 'sorteo', 'inscripto', 'activo', 'inactivo', 'egresado', 'rechazado'];
    if (studentData.status && !validStatus.includes(studentData.status)) {
      errors.push(`Estado inválido. Valores válidos: ${validStatus.join(', ')}`);
    }

    // Validar vaccination_status
    const validVaccinationStatus = ['completo', 'incompleto', 'pendiente', 'no_informado'];
    if (studentData.vaccination_status && !validVaccinationStatus.includes(studentData.vaccination_status)) {
      errors.push(`Estado de vacunación inválido. Valores válidos: ${validVaccinationStatus.join(', ')}`);
    }

    // Validar blood_type
    const validBloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'No informado'];
    if (studentData.blood_type && !validBloodTypes.includes(studentData.blood_type)) {
      errors.push(`Grupo sanguíneo inválido. Valores válidos: ${validBloodTypes.join(', ')}`);
    }

    // Validar guardians array for updates
    if (studentData.guardians && Array.isArray(studentData.guardians)) {
      studentData.guardians.forEach((g, index) => {
        const hasFirstName = g.first_name && String(g.first_name).trim() !== '';
        const hasLastName = g.paternal_surname && String(g.paternal_surname).trim() !== '';
        const hasDni = g.dni && String(g.dni).trim() !== '';

        if (!hasFirstName || !hasLastName || !hasDni) {
          errors.push(`Guardián #${index + 1}: Nombre, Apellido y DNI son requeridos`);
        }
      });
    }

    if (errors.length > 0) {
      throw new AppError(`Errores de validación: ${errors.join('; ')}`, 400);
    }

    return true;
  }
}

module.exports = StudentValidator;