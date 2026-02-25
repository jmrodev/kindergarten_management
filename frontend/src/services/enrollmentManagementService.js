import api from '../utils/api';

const enrollmentManagementService = {
    getPending() {
        return api.get('/api/enrollment-management/pending');
    },

    getCompleted() {
        return api.get('/api/enrollment-management/completed');
    },

    approve(id) {
        return api.patch(`/api/enrollment-management/${id}/approve`);
    },

    reject(id, reason) {
        return api.patch(`/api/enrollment-management/${id}/reject`, { reason });
    },

    getDetails(id) {
        return api.get(`/api/enrollment-management/${id}`);
    },

    getPreEnrolled() {
        return api.get('/api/enrollment-management/pre-enrolled');
    },

    approveWithVerification(id) {
        return api.patch(`/api/enrollment-management/${id}/approve-with-verification`);
    }
};

export default enrollmentManagementService;
