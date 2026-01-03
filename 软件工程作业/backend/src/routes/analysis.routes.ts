import { Router } from 'express';
import analysisController from '../controllers/analysis.controller';
import { authenticate } from '../middleware/auth';

const router = Router();

router.get('/excel/:fileId', authenticate, analysisController.analyzeExcel);
router.get('/pdf/:fileId', authenticate, analysisController.analyzePDF);
router.get('/excel/:fileId/data', authenticate, analysisController.getExcelData);
router.post('/excel/:fileId/chart', authenticate, analysisController.generateChart);

export default router;

