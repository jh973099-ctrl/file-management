import xlsx from 'xlsx';
import pdf from 'pdf-parse';
import fs from 'fs/promises';
import { ExcelAnalysisResult, PDFAnalysisResult } from '../types';

export class AnalysisService {
  async analyzeExcel(filePath: string): Promise<ExcelAnalysisResult> {
    try {
      const buffer = await fs.readFile(filePath);
      const workbook = xlsx.read(buffer, { type: 'buffer' });

      const sheetNames = workbook.SheetNames;
      const firstSheet = workbook.Sheets[sheetNames[0]];
      
      // Convert to JSON
      const data = xlsx.utils.sheet_to_json(firstSheet, { header: 1 }) as any[][];

      // Basic statistics
      const rowCount = data.length;
      const columnCount = data[0]?.length || 0;

      // Analyze numeric columns
      const numericColumns: Record<string, any> = {};
      
      if (data.length > 1) {
        const headers = data[0];
        
        for (let colIndex = 0; colIndex < headers.length; colIndex++) {
          const columnName = String(headers[colIndex]);
          const columnValues = data.slice(1).map(row => row[colIndex]);
          
          // Check if column is numeric
          const numericValues = columnValues.filter(val => typeof val === 'number');
          
          if (numericValues.length > 0) {
            numericColumns[columnName] = {
              min: Math.min(...numericValues),
              max: Math.max(...numericValues),
              avg: numericValues.reduce((a, b) => a + b, 0) / numericValues.length,
              sum: numericValues.reduce((a, b) => a + b, 0),
              count: numericValues.length,
            };
          }
        }
      }

      return {
        sheets: sheetNames,
        rowCount,
        columnCount,
        data: data.slice(0, 100), // Limit to first 100 rows for preview
        summary: {
          numericColumns,
        },
      };
    } catch (error) {
      throw new Error(`Failed to analyze Excel file: ${error}`);
    }
  }

  async analyzePDF(filePath: string): Promise<PDFAnalysisResult> {
    try {
      const buffer = await fs.readFile(filePath);
      const data = await pdf(buffer);

      return {
        pageCount: data.numpages,
        text: data.text,
        metadata: data.info,
      };
    } catch (error) {
      throw new Error(`Failed to analyze PDF file: ${error}`);
    }
  }

  async getExcelData(filePath: string, sheetName?: string, range?: string) {
    try {
      const buffer = await fs.readFile(filePath);
      const workbook = xlsx.read(buffer, { type: 'buffer' });

      const targetSheet = sheetName || workbook.SheetNames[0];
      const sheet = workbook.Sheets[targetSheet];

      const data = xlsx.utils.sheet_to_json(sheet, { header: 1 });

      return {
        sheetName: targetSheet,
        data,
      };
    } catch (error) {
      throw new Error(`Failed to read Excel data: ${error}`);
    }
  }

  async generateExcelChart(filePath: string, config: {
    chartType: 'bar' | 'line' | 'pie';
    xColumn: string;
    yColumn: string;
  }) {
    try {
      const buffer = await fs.readFile(filePath);
      const workbook = xlsx.read(buffer, { type: 'buffer' });
      const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
      
      const data = xlsx.utils.sheet_to_json(firstSheet) as any[];

      const chartData = data.map(row => ({
        x: row[config.xColumn],
        y: row[config.yColumn],
      }));

      return {
        type: config.chartType,
        data: chartData,
      };
    } catch (error) {
      throw new Error(`Failed to generate chart: ${error}`);
    }
  }
}

export default new AnalysisService();

