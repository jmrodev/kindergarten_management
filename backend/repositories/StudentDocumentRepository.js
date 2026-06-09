// repositories/StudentDocumentRepository.js
const { getConnection } = require('../db');

class StudentDocumentRepository {
    static async getAll(filters = {}) {
        const conn = await getConnection();
        try {
            let query = `SELECT sd.*, 
                   CONCAT(s.first_name, ' ', s.paternal_surname) AS student_name,
                   s.dni as student_dni
                   FROM student_documents sd
                   JOIN student s ON sd.student_id = s.id
                   WHERE 1=1`;
            const params = [];

            if (filters.studentId) {
                query += ' AND sd.student_id = ?';
                params.push(filters.studentId);
            }
            if (filters.documentType) {
                query += ' AND sd.document_type = ?';
                params.push(filters.documentType);
            }

            query += ' ORDER BY sd.upload_date DESC';

            const result = await conn.query(query, params);
            return result;
        } finally {
            conn.release();
        }
    }

    static async getById(id) {
        const conn = await getConnection();
        try {
            const result = await conn.query(
                `SELECT sd.*, 
                 CONCAT(s.first_name, ' ', s.paternal_surname) AS student_name,
                 s.dni as student_dni
                 FROM student_documents sd
                 JOIN student s ON sd.student_id = s.id
                 WHERE sd.id = ?`,
                [id]
            );
            return result[0];
        } finally {
            conn.release();
        }
    }

    static async create(docData) {
        const conn = await getConnection();
        try {
            const result = await conn.query(
                `INSERT INTO student_documents (
                    student_id, document_type, file_name, file_path, 
                    file_size, mime_type, uploaded_by, upload_date
                ) VALUES (?, ?, ?, ?, ?, ?, ?, NOW())`,
                [
                    docData.student_id,
                    docData.document_type,
                    docData.file_name,
                    docData.file_path,
                    docData.file_size,
                    docData.mime_type,
                    docData.uploaded_by
                ]
            );
            return result.insertId;
        } finally {
            conn.release();
        }
    }

    static async delete(id) {
        const conn = await getConnection();
        try {
            const result = await conn.query('DELETE FROM student_documents WHERE id = ?', [id]);
            return result.affectedRows > 0;
        } finally {
            conn.release();
        }
    }

    static async verifyDelivery(id, verifierId) {
        const conn = await getConnection();
        try {
            const result = await conn.query(
                `UPDATE student_documents 
                 SET delivery_verified = TRUE, 
                     delivery_verified_by = ?, 
                     delivery_verified_at = NOW() 
                 WHERE id = ?`,
                [verifierId, id]
            );
            return result.affectedRows > 0;
        } finally {
            conn.release();
        }
    }
}

module.exports = StudentDocumentRepository;
