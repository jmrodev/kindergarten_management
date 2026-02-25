import api from '../utils/api'

const guardianService = {
    /**
     * Get all guardians
     */
    async getAll(filters = {}) {
        const params = new URLSearchParams()
        Object.entries(filters).forEach(([key, value]) => {
            if (value !== undefined && value !== null) params.append(key, value)
        })
        const queryString = params.toString()
        return api.get(`/api/guardians${queryString ? '?' + queryString : ''}`)
    },

    /**
     * Get guardian by ID
     */
    async getById(id) {
        return api.get(`/api/guardians/${id}`)
    },

    /**
     * Create a new guardian
     */
    async create(data) {
        return api.post('/api/guardians', data)
    },

    /**
     * Update an existing guardian
     */
    async update(id, data) {
        return api.put(`/api/guardians/${id}`, data)
    },

    /**
     * Delete a guardian
     */
    async delete(id) {
        return api.del(`/api/guardians/${id}`)
    },

    /**
     * Update relationship between student and guardian
     */
    async updateRelation(studentId, guardianId, relationData) {
        return api.put(`/api/guardians/student/${studentId}/guardian/${guardianId}`, relationData)
    },

    /**
     * Remove guardian from student
     */
    async removeFromStudent(studentId, guardianId) {
        return api.del(`/api/guardians/student/${studentId}/guardian/${guardianId}`)
    }
}

export default guardianService
