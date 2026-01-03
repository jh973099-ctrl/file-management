import { Request } from 'express';

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: string;
  };
}

export interface FileUploadRequest extends AuthenticatedRequest {
  file?: Express.Multer.File;
  files?: Express.Multer.File[];
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  username: string;
  password: string;
}

export interface FileMetadata {
  id: string;
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
  path: string;
  userId: string;
  categoryId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ExcelAnalysisResult {
  sheets: string[];
  rowCount: number;
  columnCount: number;
  data: any[][];
  summary: {
    numericColumns: Record<string, {
      min: number;
      max: number;
      avg: number;
      sum: number;
    }>;
  };
}

export interface PDFAnalysisResult {
  pageCount: number;
  text: string;
  metadata?: any;
}

