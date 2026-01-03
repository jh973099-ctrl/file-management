# API 文档

## 基础信息

- **Base URL**: `http://localhost:5000/api`
- **认证方式**: JWT Bearer Token
- **Content-Type**: `application/json` (文件上传时为 `multipart/form-data`)

## 认证相关 API

### 用户注册

**POST** `/auth/register`

**请求体**:
```json
{
  "email": "user@example.com",
  "username": "username",
  "password": "password123"
}
```

**响应**:
```json
{
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "username": "username",
      "role": "USER",
      "createdAt": "2024-01-01T00:00:00.000Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### 用户登录

**POST** `/auth/login`

**请求体**:
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**响应**: 同注册接口

### 获取当前用户信息

**GET** `/auth/profile`

**Headers**: `Authorization: Bearer {token}`

**响应**:
```json
{
  "data": {
    "id": "uuid",
    "email": "user@example.com",
    "username": "username",
    "role": "USER",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

## 文件管理 API

### 上传单个文件

**POST** `/files/upload`

**Headers**: 
- `Authorization: Bearer {token}`
- `Content-Type: multipart/form-data`

**请求体** (form-data):
- `file`: File (必需)
- `categoryId`: string (可选)
- `tagIds`: JSON string array (可选)

**响应**:
```json
{
  "message": "File uploaded successfully",
  "data": {
    "id": "uuid",
    "filename": "file-123456789.pdf",
    "originalName": "document.pdf",
    "mimeType": "application/pdf",
    "size": 1024000,
    "path": "uploads/file-123456789.pdf",
    "userId": "uuid",
    "categoryId": null,
    "tags": [],
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### 批量上传文件

**POST** `/files/upload-multiple`

**Headers**: 
- `Authorization: Bearer {token}`
- `Content-Type: multipart/form-data`

**请求体** (form-data):
- `files`: File[] (必需，最多10个)
- `categoryId`: string (可选)
- `tagIds`: JSON string array (可选)

**响应**:
```json
{
  "message": "Files uploaded successfully",
  "data": [
    { /* 文件对象1 */ },
    { /* 文件对象2 */ }
  ]
}
```

### 获取文件列表

**GET** `/files`

**Headers**: `Authorization: Bearer {token}`

**Query Parameters**:
- `categoryId`: string (可选) - 按分类筛选
- `tagIds`: string (可选) - 按标签筛选，逗号分隔
- `search`: string (可选) - 搜索文件名和描述

**响应**:
```json
{
  "data": [
    {
      "id": "uuid",
      "filename": "file-123456789.pdf",
      "originalName": "document.pdf",
      "mimeType": "application/pdf",
      "size": 1024000,
      "description": null,
      "user": {
        "id": "uuid",
        "username": "username",
        "email": "user@example.com"
      },
      "category": null,
      "tags": [],
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

### 获取文件详情

**GET** `/files/:id`

**Headers**: `Authorization: Bearer {token}`

**响应**: 单个文件对象

### 更新文件信息

**PUT** `/files/:id`

**Headers**: `Authorization: Bearer {token}`

**请求体**:
```json
{
  "description": "File description",
  "categoryId": "uuid",
  "tagIds": ["uuid1", "uuid2"]
}
```

**响应**:
```json
{
  "message": "File updated successfully",
  "data": { /* 更新后的文件对象 */ }
}
```

### 删除文件

**DELETE** `/files/:id`

**Headers**: `Authorization: Bearer {token}`

**响应**:
```json
{
  "message": "File deleted successfully"
}
```

### 下载文件

**GET** `/files/:id/download`

**Headers**: `Authorization: Bearer {token}`

**响应**: 文件二进制流

## 数据分析 API

### 分析 Excel 文件

**GET** `/analysis/excel/:fileId`

**Headers**: `Authorization: Bearer {token}`

**响应**:
```json
{
  "message": "Excel analysis completed",
  "data": {
    "sheets": ["Sheet1", "Sheet2"],
    "rowCount": 100,
    "columnCount": 10,
    "data": [ /* 前100行数据 */ ],
    "summary": {
      "numericColumns": {
        "Age": {
          "min": 18,
          "max": 65,
          "avg": 35.5,
          "sum": 3550,
          "count": 100
        }
      }
    }
  }
}
```

### 分析 PDF 文件

**GET** `/analysis/pdf/:fileId`

**Headers**: `Authorization: Bearer {token}`

**响应**:
```json
{
  "message": "PDF analysis completed",
  "data": {
    "pageCount": 10,
    "text": "Extracted text content...",
    "metadata": {
      "title": "Document Title",
      "author": "Author Name"
    }
  }
}
```

### 获取 Excel 数据

**GET** `/analysis/excel/:fileId/data`

**Headers**: `Authorization: Bearer {token}`

**Query Parameters**:
- `sheetName`: string (可选) - 工作表名称
- `range`: string (可选) - 数据范围

**响应**:
```json
{
  "data": {
    "sheetName": "Sheet1",
    "data": [ /* 完整数据 */ ]
  }
}
```

### 生成图表

**POST** `/analysis/excel/:fileId/chart`

**Headers**: `Authorization: Bearer {token}`

**请求体**:
```json
{
  "chartType": "bar",
  "xColumn": "Month",
  "yColumn": "Sales"
}
```

**响应**:
```json
{
  "message": "Chart generated successfully",
  "data": {
    "type": "bar",
    "data": [
      { "x": "January", "y": 1000 },
      { "x": "February", "y": 1500 }
    ]
  }
}
```

## 错误响应

所有 API 在发生错误时返回以下格式：

```json
{
  "error": "Error message description"
}
```

### 常见错误码

- `400 Bad Request`: 请求参数错误
- `401 Unauthorized`: 未授权，需要登录
- `403 Forbidden`: 无权限访问
- `404 Not Found`: 资源不存在
- `500 Internal Server Error`: 服务器内部错误

## 使用示例

### JavaScript (Axios)

```javascript
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// 登录
const login = async () => {
  const response = await api.post('/auth/login', {
    email: 'user@example.com',
    password: 'password123'
  });
  const token = response.data.data.token;

  // 设置认证 token
  api.defaults.headers.common['Authorization'] = `Bearer ${token}`;

  return response.data;
};

// 上传文件
const uploadFile = async (file) => {
  const formData = new FormData();
  formData.append('file', file);

  const response = await api.post('/files/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });

  return response.data;
};

// 获取文件列表
const getFiles = async () => {
  const response = await api.get('/files');
  return response.data;
};
```

### cURL

```bash
# 登录
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'

# 上传文件
curl -X POST http://localhost:5000/api/files/upload \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "file=@/path/to/file.pdf"

# 获取文件列表
curl -X GET http://localhost:5000/api/files \
  -H "Authorization: Bearer YOUR_TOKEN"
```

