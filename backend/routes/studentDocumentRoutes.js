// routes/studentDocumentRoutes.js
const express = require('express');
const router = express.Router();
const StudentDocumentController = require('../controllers/StudentDocumentController');
const { protect, authorize } = require('../middleware/auth');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Configuración de multer
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadDir = path.join(__dirname, '../uploads/documents');
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({
    storage: storage,
    limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
    fileFilter: (req, file, cb) => {
        const allowedTypes = /jpeg|jpg|png|pdf/;
        const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = allowedTypes.test(file.mimetype);

        if (mimetype && extname) {
            return cb(null, true);
        } else {
            cb(new Error('Solo se permiten archivos JPG, PNG o PDF'));
        }
    }
});

// All routes are protected
router.use(protect);

// GET /api/student-documents - List documents with filters
router.get('/', authorize('admin', 'director', 'secretary', 'teacher'), StudentDocumentController.getAll);

// GET /api/student-documents/:id - Get doc details
router.get('/:id', authorize('admin', 'director', 'secretary', 'teacher'), StudentDocumentController.getById);

// POST /api/student-documents/upload - Upload new document
router.post('/upload', authorize('admin', 'director', 'secretary', 'teacher'), upload.single('document'), StudentDocumentController.upload);

// PATCH /api/student-documents/:id/verify - Verify document
router.patch('/:id/verify', authorize('admin', 'director', 'secretary'), StudentDocumentController.verify);

// DELETE /api/student-documents/:id - Delete document
router.delete('/:id', authorize('admin', 'director', 'secretary'), StudentDocumentController.delete);

module.exports = router;
