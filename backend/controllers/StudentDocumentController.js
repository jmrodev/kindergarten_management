// controllers/StudentDocumentController.js
const StudentDocumentRepository = require('../repositories/StudentDocumentRepository');
const { AppError } = require('../middleware/errorHandler');
const path = require('path');
const fs = require('fs');

class StudentDocumentController {
    static async getAll(req, res, next) {
        try {
            const filters = req.query;
            const documents = await StudentDocumentRepository.getAll(filters);
            res.json({ status: 'success', data: documents });
        } catch (error) {
            next(error);
        }
    }

    static async getById(req, res, next) {
        try {
            const { id } = req.params;
            const doc = await StudentDocumentRepository.getById(id);
            if (!doc) return next(new AppError('Document not found', 404));
            res.json({ status: 'success', data: doc });
        } catch (error) {
            next(error);
        }
    }

    static async upload(req, res, next) {
        try {
            if (!req.file) return next(new AppError('No file uploaded', 400));
            if (!req.body.student_id) return next(new AppError('Student ID is required', 400));

            const docData = {
                student_id: req.body.student_id,
                document_type: req.body.document_type || 'otro',
                file_name: req.file.originalname,
                file_path: `/uploads/documents/${req.file.filename}`,
                file_size: req.file.size,
                mime_type: req.file.mimetype,
                uploaded_by: req.user.id
            };

            const docId = await StudentDocumentRepository.create(docData);
            const createdDoc = await StudentDocumentRepository.getById(docId);

            res.status(201).json({
                status: 'success',
                message: 'Document uploaded successfully',
                data: createdDoc
            });
        } catch (error) {
            next(error);
        }
    }

    static async verify(req, res, next) {
        try {
            const { id } = req.params;
            const success = await StudentDocumentRepository.verifyDelivery(id, req.user.id);
            if (!success) return next(new AppError('Document not found', 404));
            res.json({ status: 'success', message: 'Document verified' });
        } catch (error) {
            next(error);
        }
    }

    static async delete(req, res, next) {
        try {
            const { id } = req.params;
            const doc = await StudentDocumentRepository.getById(id);
            if (!doc) return next(new AppError('Document not found', 404));

            // Delete physical file
            const fullPath = path.join(__dirname, '..', doc.file_path);
            if (fs.existsSync(fullPath)) {
                fs.unlinkSync(fullPath);
            }

            await StudentDocumentRepository.delete(id);
            res.json({ status: 'success', message: 'Document deleted' });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = StudentDocumentController;
