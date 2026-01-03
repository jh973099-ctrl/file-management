import apiClient from './client';
import { File } from '../types';

export const fileApi = {
  uploadFile: async (file: globalThis.File, categoryId?: string, tagIds?: string[]): Promise<File> => {
    const formData = new FormData();
    formData.append('file', file);
    if (categoryId) formData.append('categoryId', categoryId);
    if (tagIds) formData.append('tagIds', JSON.stringify(tagIds));

    const response = await apiClient.post('/files/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data.data;
  },

  uploadMultiple: async (files: globalThis.File[], categoryId?: string, tagIds?: string[]): Promise<File[]> => {
    const formData = new FormData();
    files.forEach((file) => formData.append('files', file));
    if (categoryId) formData.append('categoryId', categoryId);
    if (tagIds) formData.append('tagIds', JSON.stringify(tagIds));

    const response = await apiClient.post('/files/upload-multiple', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data.data;
  },

  getFiles: async (filters?: {
    categoryId?: string;
    tagIds?: string[];
    search?: string;
  }): Promise<File[]> => {
    const params = new URLSearchParams();
    if (filters?.categoryId) params.append('categoryId', filters.categoryId);
    if (filters?.tagIds) params.append('tagIds', filters.tagIds.join(','));
    if (filters?.search) params.append('search', filters.search);

    const response = await apiClient.get('/files', { params });
    return response.data.data;
  },

  getFileById: async (id: string): Promise<File> => {
    const response = await apiClient.get(`/files/${id}`);
    return response.data.data;
  },

  updateFile: async (
    id: string,
    data: { description?: string; categoryId?: string; tagIds?: string[] }
  ): Promise<File> => {
    const response = await apiClient.put(`/files/${id}`, data);
    return response.data.data;
  },

  deleteFile: async (id: string): Promise<void> => {
    await apiClient.delete(`/files/${id}`);
  },

  downloadFile: async (id: string, filename: string): Promise<void> => {
    const response = await apiClient.get(`/files/${id}/download`, {
      responseType: 'blob',
    });
    
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    link.remove();
  },
};

