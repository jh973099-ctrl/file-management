import { Response } from 'express';
import { AuthenticatedRequest } from '../types';
import analysisService from '../services/analysis.service';
import fileService from '../services/file.service';

export class AnalysisController {
  async analyzeExcel(req: AuthenticatedRequest, res: Response) {
    try {
      const userId = req.user?.id;
      const { fileId } = req.params;

      if (!userId) {
        return res.status(401).json({ error: 'Unauthorized' });
      }

      const file = await fileService.getFileById(fileId, userId);

      if (!file) {
        return res.status(404).json({ error: 'File not found' });
      }

      if (!file.mimeType.includes('spreadsheet') && !file.mimeType.includes('excel')) {
        return res.status(400).json({ error: 'File is not an Excel file' });
      }

      const analysis = await analysisService.analyzeExcel(file.path);

      res.json({
        message: 'Excel analysis completed',
        data: analysis,
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  async analyzePDF(req: AuthenticatedRequest, res: Response) {
    try {
      const userId = req.user?.id;
      const { fileId } = req.params;

      if (!userId) {
        return res.status(401).json({ error: 'Unauthorized' });
      }

      const file = await fileService.getFileById(fileId, userId);

      if (!file) {
        return res.status(404).json({ error: 'File not found' });
      }

      if (file.mimeType !== 'application/pdf') {
        return res.status(400).json({ error: 'File is not a PDF' });
      }

      const analysis = await analysisService.analyzePDF(file.path);

      res.json({
        message: 'PDF analysis completed',
        data: analysis,
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  async getExcelData(req: AuthenticatedRequest, res: Response) {
    try {
      const userId = req.user?.id;
      const { fileId } = req.params;
      const { sheetName, range } = req.query;

      if (!userId) {
        return res.status(401).json({ error: 'Unauthorized' });
      }

      const file = await fileService.getFileById(fileId, userId);

      if (!file) {
        return res.status(404).json({ error: 'File not found' });
      }

      const data = await analysisService.getExcelData(
        file.path,
        sheetName as string,
        range as string
      );

      res.json({ data });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  async generateChart(req: AuthenticatedRequest, res: Response) {
    try {
      const userId = req.user?.id;
      const { fileId } = req.params;
      const { chartType, xColumn, yColumn } = req.body;

      if (!userId) {
        return res.status(401).json({ error: 'Unauthorized' });
      }

      const file = await fileService.getFileById(fileId, userId);

      if (!file) {
        return res.status(404).json({ error: 'File not found' });
      }

      const chartData = await analysisService.generateExcelChart(file.path, {
        chartType,
        xColumn,
        yColumn,
      });

      res.json({
        message: 'Chart generated successfully',
        data: chartData,
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
}

export default new AnalysisController();

