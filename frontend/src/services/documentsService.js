import api from '../utils/api';

const documentsService = {
    /**
     * Get all student documents
     * @param {Object} filters - Filter documents (studentId, documentType)
     */
    async getAll(filters = {}) {
        const params = new URLSearchParams();
        Object.entries(filters).forEach(([key, value]) => {
            if (value) params.append(key, value);
        });
        const queryString = params.toString();
        return api.get(`/api/student-documents${queryString ? '?' + queryString : ''}`);
    },

    /**
     * Upload a new document
     * @param {FormData} formData - Should contain 'document' (file) and 'student_id', 'document_type'
     */
    async upload(formData) {
        // Note: api.post might need adjustment if it doesn't handle FormData automatically
        // Checking api.js usually helps but standard fetch/axios does.
        return api.post('/api/student-documents/upload', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            }
        });
    },

    /**
     * Get document details by ID
     */
    async getById(id) {
        return api.get(`/api/student-documents/${id}`);
    },

    /**
     * Verify a document
     */
    async verify(id) {
        return api.patch(`/api/student-documents/${id}/verify`);
    },

    /**
     * Delete a document
     */
    async delete(id) {
        return api.del(`/api/student-documents/${id}`);
    }
};

export default documentsService;
