export interface User {
  id: string;
  email: string;
  username: string;
  role: 'USER' | 'ADMIN';
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  user: User;
  token: string;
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

export interface File {
  id: string;
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
  path: string;
  description?: string;
  userId: string;
  categoryId?: string;
  category?: Category;
  tags: Tag[];
  user: {
    id: string;
    username: string;
    email: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
  description?: string;
  color?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Tag {
  id: string;
  name: string;
  color?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ExcelAnalysis {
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
      count: number;
    }>;
  };
}

export interface PDFAnalysis {
  pageCount: number;
  text: string;
  metadata?: any;
}

export interface ChartConfig {
  chartType: 'bar' | 'line' | 'pie';
  xColumn: string;
  yColumn: string;
}

export interface ChartData {
  type: string;
  data: Array<{ x: any; y: any }>;
}

