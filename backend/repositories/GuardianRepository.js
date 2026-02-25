// repositories/GuardianRepository.js
const { getConnection } = require('../db');

class GuardianRepository {
  static async getAll(options = {}) {
    const conn = await getConnection();
    try {
      const { filters = {}, pagination = {} } = options;
      let query = `
        SELECT g.*, 
               a.street, a.number, a.city, a.provincia,
               pp.name as portal_user_name,
               r.role_name
        FROM guardian g
        LEFT JOIN address a ON g.address_id = a.id
        LEFT JOIN parent_portal_users pp ON g.parent_portal_user_id = pp.id
        LEFT JOIN role r ON g.role_id = r.id
        WHERE 1=1
      `;
      const params = [];

      // Apply filters
      if (filters.roleId) {
        query += ' AND g.role_id = ?';
        params.push(filters.roleId);
      }

      if (filters.dni) {
        query += ' AND g.dni = ?';
        params.push(filters.dni);
      }

      // Apply pagination
      if (pagination.limit && pagination.offset !== undefined) {
        query += ' LIMIT ? OFFSET ?';
        params.push(pagination.limit, pagination.offset);
      } else if (pagination.limit) {
        query += ' LIMIT ?';
        params.push(pagination.limit);
      }

      query += ' ORDER BY g.paternal_surname, g.first_name';

      const results = await conn.query(query, params);
      return results;
    } finally {
      conn.release();
    }
  }

  static async getById(id) {
    const conn = await getConnection();
    try {
      const result = await conn.query(
        `SELECT g.*, 
         a.street, a.number, a.city, a.provincia,
         pp.name as portal_user_name,
         r.role_name
         FROM guardian g
         LEFT JOIN address a ON g.address_id = a.id
         LEFT JOIN parent_portal_users pp ON g.parent_portal_user_id = pp.id
         LEFT JOIN role r ON g.role_id = r.id
         WHERE g.id = ?`,
        [id]
      );
      return result[0];
    } finally {
      conn.release();
    }
  }

  static async create(guardianData, externalConn = null) {
    const conn = externalConn || await getConnection();
    try {
      const result = await conn.query(
        `INSERT INTO guardian (first_name, middle_name_optional, paternal_surname, 
         maternal_surname, preferred_surname, dni, address_id, phone, 
         email_optional, workplace, work_phone, authorized_pickup, 
         authorized_change, parent_portal_user_id, role_id) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          guardianData.first_name,
          guardianData.middle_name_optional,
          guardianData.paternal_surname,
          guardianData.maternal_surname,
          guardianData.preferred_surname,
          guardianData.dni,
          guardianData.address_id,
          guardianData.phone,
          guardianData.email_optional,
          guardianData.workplace,
          guardianData.work_phone,
          guardianData.authorized_pickup || false,
          guardianData.authorized_change || false,
          guardianData.parent_portal_user_id,
          guardianData.role_id
        ]
      );
      return result.insertId;
    } finally {
      if (!externalConn) conn.release();
    }
  }

  static async update(id, guardianData, externalConn = null) {
    const conn = externalConn || await getConnection();
    try {
      const result = await conn.query(
        `UPDATE guardian SET first_name = ?, middle_name_optional = ?, 
         paternal_surname = ?, maternal_surname = ?, preferred_surname = ?, 
         dni = ?, address_id = ?, phone = ?, email_optional = ?, workplace = ?, 
         work_phone = ?, authorized_pickup = ?, authorized_change = ?, 
         parent_portal_user_id = ?, role_id = ? WHERE id = ?`,
        [
          guardianData.first_name,
          guardianData.middle_name_optional,
          guardianData.paternal_surname,
          guardianData.maternal_surname,
          guardianData.preferred_surname,
          guardianData.dni,
          guardianData.address_id,
          guardianData.phone,
          guardianData.email_optional,
          guardianData.workplace,
          guardianData.work_phone,
          guardianData.authorized_pickup,
          guardianData.authorized_change,
          guardianData.parent_portal_user_id,
          guardianData.role_id,
          id
        ]
      );
      return result.affectedRows > 0;
    } finally {
      if (!externalConn) conn.release();
    }
  }

  static async delete(id) {
    const conn = await getConnection();
    try {
      // First remove from student_guardian relationships
      await conn.query('DELETE FROM student_guardian WHERE guardian_id = ?', [id]);

      // Then delete the guardian
      const result = await conn.query('DELETE FROM guardian WHERE id = ?', [id]);
      return result.affectedRows > 0;
    } finally {
      conn.release();
    }
  }

  static async findByStudentId(studentId) {
    const conn = await getConnection();
    try {
      const result = await conn.query(
        `SELECT g.*, 
         a.street, a.number, a.city, a.provincia,
         sg.relationship_type, sg.is_primary, sg.is_emergency, sg.authorized_pickup, sg.authorized_diaper_change,
         sg.can_pickup, sg.can_change_diaper, sg.has_restraining_order,
         sg.custody_rights, sg.financial_responsible, sg.notes,
         pp.name as portal_user_name
         FROM guardian g
         LEFT JOIN address a ON g.address_id = a.id
         JOIN student_guardian sg ON g.id = sg.guardian_id
         LEFT JOIN parent_portal_users pp ON g.parent_portal_user_id = pp.id
         WHERE sg.student_id = ?
         ORDER BY sg.is_primary DESC, g.paternal_surname, g.first_name`,
        [studentId]
      );
      return result;
    } finally {
      conn.release();
    }
  }

  static async getAllRelationships(searchTerm = '') {
    const conn = await getConnection();
    try {
      let query = `
        SELECT sg.*, 
               g.first_name as guardian_first_name, g.paternal_surname as guardian_paternal_surname,
               s.first_name as student_first_name, s.paternal_surname as student_paternal_surname
        FROM student_guardian sg
        JOIN guardian g ON sg.guardian_id = g.id
        JOIN student s ON sg.student_id = s.id
        WHERE 1=1
      `;
      const params = [];

      if (searchTerm) {
        query += ` AND (g.first_name LIKE ? OR g.paternal_surname LIKE ? OR s.first_name LIKE ? OR s.paternal_surname LIKE ?)`;
        const term = `%${searchTerm}%`;
        params.push(term, term, term, term);
      }

      return await conn.query(query, params);
    } finally {
      conn.release();
    }
  }

  static async count(filters = {}) {
    const conn = await getConnection();
    try {
      let query = `
        SELECT CAST(COUNT(*) AS SIGNED) as count
        FROM guardian g
        LEFT JOIN role r ON g.role_id = r.id
        WHERE 1=1
      `;
      const params = [];

      if (filters.roleId) {
        query += ' AND g.role_id = ?';
        params.push(filters.roleId);
      }

      const result = await conn.query(query, params);
      return result[0].count;
    } finally {
      conn.release();
    }
  }

  static async assignToStudent(studentId, guardianId, relationData) {
    const conn = await getConnection();
    try {
      const result = await conn.query(
        `INSERT INTO student_guardian 
        (student_id, guardian_id, relationship_type, is_primary, authorized_pickup, authorized_diaper_change, notes) 
        VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
          studentId,
          guardianId,
          relationData.relationship,
          relationData.isPrimary,
          relationData.authorizedPickup,
          relationData.authorizedDiaperChange,
          relationData.notes
        ]
      );
      return result.insertId;
    } finally {
      conn.release();
    }
  }

  static async updateRelation(studentId, guardianId, relationData) {
    const conn = await getConnection();
    try {
      const result = await conn.query(
        `UPDATE student_guardian 
         SET relationship_type = ?, 
         is_primary = ?, 
         is_emergency = ?,
         authorized_pickup = ?, 
         authorized_diaper_change = ?,
         can_pickup = ?,
         can_change_diaper = ?,
         has_restraining_order = ?,
         notes = ?,
         updated_at = NOW()
     WHERE student_id = ? AND guardian_id = ?`,
        [
          relationData.relationship,
          relationData.isPrimary ? 1 : 0,
          relationData.isEmergency ? 1 : 0,
          relationData.authorizedPickup ? 1 : 0,
          relationData.authorizedDiaperChange ? 1 : 0,
          relationData.canPickup !== undefined ? (relationData.canPickup ? 1 : 0) : (relationData.authorizedPickup ? 1 : 0),
          relationData.canChangeDiaper !== undefined ? (relationData.canChangeDiaper ? 1 : 0) : (relationData.authorizedDiaperChange ? 1 : 0),
          relationData.hasRestrainingOrder ? 1 : 0,
          relationData.notes || '',
          studentId,
          guardianId
        ]
      );
      return result.affectedRows > 0;
    } finally {
      conn.release();
    }
  }

  static async removeFromStudent(studentId, guardianId) {
    const conn = await getConnection();
    try {
      // Check if it's the last guardian? (Optional validation, but good practice)
      const countResult = await conn.query(
        'SELECT COUNT(*) as count FROM student_guardian WHERE student_id = ?',
        [studentId]
      );
      if (countResult[0].count <= 1) {
        throw new Error('Cannot remove last guardian');
      }

      const result = await conn.query(
        'DELETE FROM student_guardian WHERE student_id = ? AND guardian_id = ?',
        [studentId, guardianId]
      );
      return result.affectedRows > 0;
    } finally {
      conn.release();
    }
  }
}

module.exports = GuardianRepository;