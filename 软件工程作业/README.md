# 文件管理系统 (File Management System)

## 技术栈

### 前端
- React 18
- TypeScript
- Ant Design
- Axios
- React Router

### 后端
- Node.js
- Express
- TypeScript
- Prisma ORM
- PostgreSQL

### 功能特性
- ✅ 文件上传（支持 PDF、Excel）
- ✅ 拖拽上传
- ✅ 批量上传
- ✅ 文件预览（PDF、Excel）
- ✅ 文件分类与标签
- ✅ 搜索与过滤
- ✅ 数据分析（Excel统计、可视化）
- ✅ 用户认证与权限控制

## 项目结构

```
file-management-system/
├── backend/                 # 后端服务
│   ├── src/
│   │   ├── config/          # 配置文件
│   │   ├── controllers/     # 控制器
│   │   ├── middleware/      # 中间件
│   │   ├── routes/          # 路由
│   │   ├── services/        # 业务逻辑
│   │   ├── utils/           # 工具函数
│   │   ├── types/           # TypeScript类型
│   │   └── index.ts         # 入口文件
│   ├── prisma/              # Prisma配置
│   │   └── schema.prisma    # 数据库模型
│   ├── uploads/             # 文件存储目录
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/                # 前端应用
│   ├── public/
│   ├── src/
│   │   ├── api/             # API调用
│   │   ├── components/      # 组件
│   │   ├── pages/           # 页面
│   │   ├── hooks/           # 自定义Hooks
│   │   ├── store/           # 状态管理
│   │   ├── types/           # TypeScript类型
│   │   ├── utils/           # 工具函数
│   │   ├── App.tsx
│   │   └── index.tsx
│   ├── package.json
│   └── tsconfig.json
│
└── README.md
```

## 快速开始

### 前置要求
- Node.js >= 18
- PostgreSQL >= 14
- npm 或 yarn

### 数据库配置

1. 安装 PostgreSQL
2. 创建数据库：
```sql
CREATE DATABASE file_management;
```

3. 在 `backend/.env` 中配置数据库连接：
```
DATABASE_URL="postgresql://user:password@localhost:5432/file_management"
```

### 后端启动

```bash
cd backend
npm install
npm run migrate        # 运行数据库迁移
npm run dev           # 启动开发服务器
```

### 前端启动

```bash
cd frontend
npm install
npm start             # 启动开发服务器
```

## API 文档

### 认证
- `POST /api/auth/register` - 用户注册
- `POST /api/auth/login` - 用户登录
- `POST /api/auth/logout` - 用户登出

### 文件管理
- `POST /api/files/upload` - 上传文件
- `GET /api/files` - 获取文件列表
- `GET /api/files/:id` - 获取文件详情
- `GET /api/files/:id/preview` - 预览文件
- `DELETE /api/files/:id` - 删除文件
- `PUT /api/files/:id` - 更新文件信息

### 数据分析
- `POST /api/analysis/excel` - Excel数据分析
- `POST /api/analysis/pdf` - PDF内容提取

## 开发计划

- [x] 项目架构设计
- [ ] 数据库模型设计
- [ ] 后端API开发
- [ ] 前端界面开发
- [ ] 文件预览功能
- [ ] 数据分析功能
- [ ] 部署文档

## 许可证

MIT

