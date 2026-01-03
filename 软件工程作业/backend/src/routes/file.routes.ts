import { Router } from 'express';
import fileController from '../controllers/file.controller';
import { authenticate } from '../middleware/auth';
import { upload } from '../config/multer';

const router = Router();

router.post('/upload', authenticate, upload.single('file'), fileController.upload);
router.post('/upload-multiple', authenticate, upload.array('files', 10), fileController.uploadMultiple);
router.get('/', authenticate, fileController.getFiles);
router.get('/:id', authenticate, fileController.getFileById);
router.put('/:id', authenticate, fileController.updateFile);
router.delete('/:id', authenticate, fileController.deleteFile);
router.get('/:id/download', authenticate, fileController.downloadFile);

export default router;

