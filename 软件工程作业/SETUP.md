# 项目安装与配置指南

## 前置要求

确保你的开发环境已安装以下软件：

- **Node.js**: >= 18.x ([下载地址](https://nodejs.org/))
- **PostgreSQL**: >= 14.x ([下载地址](https://www.postgresql.org/download/))
- **npm** 或 **yarn**: 用于包管理

## 数据库配置

### 1. 安装 PostgreSQL

如果尚未安装 PostgreSQL，请根据你的操作系统下载并安装。

### 2. 创建数据库

启动 PostgreSQL 服务后，创建一个新数据库：

```bash
# Windows (使用 psql)
psql -U postgres

# 在 psql 中执行
CREATE DATABASE file_management;
\q
```

或使用 pgAdmin 图形界面工具创建数据库。

### 3. 配置数据库连接

在 `backend` 目录下创建 `.env` 文件：

```bash
cd backend
copy .env.example .env  # Windows
# 或
cp .env.example .env    # macOS/Linux
```

编辑 `.env` 文件，配置数据库连接字符串：

```env
DATABASE_URL="postgresql://postgres:your_password@localhost:5432/file_management"
JWT_SECRET="your-super-secret-key-change-this"
PORT=5000
NODE_ENV=development
MAX_FILE_SIZE=52428800
UPLOAD_DIR=./uploads
CORS_ORIGIN=http://localhost:3000
```

> **注意**：将 `your_password` 替换为你的 PostgreSQL 密码

## 后端安装与启动

### 1. 安装依赖

```bash
cd backend
npm install
```

### 2. 运行数据库迁移

```bash
npm run generate
npm run migrate
```

这将根据 `prisma/schema.prisma` 创建数据库表结构。

### 3. 启动后端服务

```bash
npm run dev
```

后端服务将在 `http://localhost:5000` 启动。

验证服务是否正常运行：
```bash
curl http://localhost:5000/health
```

## 前端安装与启动

### 1. 安装依赖

打开新的终端窗口：

```bash
cd frontend
npm install
```

### 2. 启动前端开发服务器

```bash
npm run dev
```

前端应用将在 `http://localhost:3000` 启动。

### 3. 访问应用

在浏览器中打开 `http://localhost:3000`，你应该看到登录页面。

## 测试账号创建

1. 访问 `http://localhost:3000/register`
2. 填写注册信息：
   - 邮箱：test@example.com
   - 用户名：testuser
   - 密码：123456
3. 点击注册按钮
4. 成功后会自动跳转到文件管理页面

## 常见问题

### 数据库连接失败

**问题**：`Error: Can't reach database server`

**解决方案**：
1. 确认 PostgreSQL 服务正在运行
2. 检查 `.env` 文件中的数据库连接字符串
3. 确认数据库已创建
4. 检查防火墙设置

### 端口被占用

**问题**：`Port 5000 is already in use`

**解决方案**：
1. 在 `.env` 中修改 `PORT` 为其他端口
2. 或者停止占用该端口的其他程序

### Prisma 迁移失败

**问题**：`Migration failed to apply`

**解决方案**：
```bash
# 重置数据库 (会删除所有数据)
cd backend
npx prisma migrate reset

# 重新运行迁移
npm run migrate
```

### 前端无法连接后端

**问题**：API 请求失败

**解决方案**：
1. 确认后端服务正在运行
2. 检查 `vite.config.ts` 中的代理配置
3. 查看浏览器控制台错误信息

## 开发工具推荐

- **Prisma Studio**：可视化数据库管理
  ```bash
  cd backend
  npm run studio
  ```
  访问 `http://localhost:5555` 查看数据库内容

- **API 测试工具**：Postman 或 Thunder Client
- **数据库客户端**：pgAdmin 或 DBeaver

## 项目结构说明

```
file-management-system/
├── backend/              # 后端 Node.js + Express + Prisma
│   ├── src/
│   │   ├── config/       # 配置文件 (数据库, multer)
│   │   ├── controllers/  # 控制器层
│   │   ├── middleware/   # 中间件 (认证等)
│   │   ├── routes/       # 路由定义
│   │   ├── services/     # 业务逻辑层
│   │   ├── types/        # TypeScript 类型定义
│   │   └── index.ts      # 应用入口
│   ├── prisma/
│   │   └── schema.prisma # 数据库模型定义
│   └── uploads/          # 文件存储目录
│
├── frontend/             # 前端 React + TypeScript + Ant Design
│   ├── src/
│   │   ├── api/          # API 调用封装
│   │   ├── components/   # 可复用组件
│   │   ├── pages/        # 页面组件
│   │   ├── types/        # TypeScript 类型
│   │   ├── App.tsx       # 应用根组件
│   │   └── main.tsx      # 应用入口
│   └── vite.config.ts    # Vite 配置
│
└── README.md
```

## 下一步

安装完成后，你可以：

1. ✅ 注册新用户
2. ✅ 上传 PDF 或 Excel 文件
3. ✅ 查看文件列表
4. ✅ 预览和分析文件
5. ✅ 下载和删除文件

享受使用文件管理系统！

