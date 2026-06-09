// models/Classroom.js

class Classroom {
  constructor(data) {
    this.id = data.id;
    this.name = data.name;
    this.capacity = data.capacity;
    this.shift = data.shift;
    this.academic_year = data.academic_year;
    this.age_group = data.age_group;
    this.is_active = data.is_active;
    this.teacher_id = data.teacher_id;
    
    // Virtual fields from joins if any
    this.teacher_first_name = data.teacher_first_name;
    this.teacher_surname = data.teacher_surname;
    this.student_count = data.student_count;
    this.min_age_years = data.min_age_years;
    this.max_age_years = data.max_age_years;
  }

  isValid() {
    // Validar campos requeridos
    if (!this.name || !this.capacity) {
      return false;
    }

    // Validar que la capacidad sea un número positivo
    const capacity = parseInt(this.capacity);
    if (isNaN(capacity) || capacity <= 0) {
      return false;
    }

    // Validar turno
    const validShifts = ['Mañana', 'Tarde', 'Completo'];
    if (this.shift && !validShifts.includes(this.shift)) {
      return false;
    }

    return true;
  }

  static fromDbRow(row) {
    if (!row) return null;
    return new Classroom(row);
  }

  toDbRow() {
    return {
      id: this.id,
      name: this.name,
      capacity: this.capacity,
      shift: this.shift,
      academic_year: this.academic_year,
      age_group: this.age_group,
      is_active: this.is_active,
      teacher_id: this.teacher_id
    };
  }
}

module.exports = Classroom;