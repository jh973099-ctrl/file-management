import apiClient from './client';
import { ExcelAnalysis, PDFAnalysis, ChartConfig, ChartData } from '../types';

export const analysisApi = {
  analyzeExcel: async (fileId: string): Promise<ExcelAnalysis> => {
    const response = await apiClient.get(`/analysis/excel/${fileId}`);
    return response.data.data;
  },

  analyzePDF: async (fileId: string): Promise<PDFAnalysis> => {
    const response = await apiClient.get(`/analysis/pdf/${fileId}`);
    return response.data.data;
  },

  getExcelData: async (fileId: string, sheetName?: string): Promise<any> => {
    const params = new URLSearchParams();
    if (sheetName) params.append('sheetName', sheetName);

    const response = await apiClient.get(`/analysis/excel/${fileId}/data`, { params });
    return response.data.data;
  },

  generateChart: async (fileId: string, config: ChartConfig): Promise<ChartData> => {
    const response = await apiClient.post(`/analysis/excel/${fileId}/chart`, config);
    return response.data.data;
  },
};

