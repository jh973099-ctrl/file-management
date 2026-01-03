# 快速开始指南

本指南将帮助你在 5-10 分钟内快速启动文件管理系统。

## 📋 前置条件检查

在开始之前，确保已安装：

- ✅ Node.js >= 18.0.0
- ✅ PostgreSQL >= 14.0
- ✅ npm 或 yarn

检查版本：

```bash
node --version
npm --version
psql --version
```

## 🚀 5 分钟快速启动

### 步骤 1: 克隆或下载项目

```bash
# 如果从 Git 克隆
git clone <repository-url>
cd file-management-system

# 或直接进入项目目录
cd file-management-system
```

### 步骤 2: 配置数据库

#### Windows 用户

```powershell
# 启动 PostgreSQL（如果未运行）
# 使用 pgAdmin 或命令行创建数据库

# 使用 psql
psql -U postgres
# 在 psql 中执行：
CREATE DATABASE file_management;
\q
```

#### macOS/Linux 用户

```bash
# 启动 PostgreSQL
sudo service postgresql start

# 创建数据库
createdb file_management
```

### 步骤 3: 后端设置

```bash
cd backend

# 安装依赖
npm install

# 配置环境变量
cp .env.example .env

# 编辑 .env 文件，修改数据库连接信息
# DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/file_management"

# 运行数据库迁移
npm run generate
npm run migrate

# (可选) 初始化测试数据
npx ts-node src/utils/seed.ts

# 启动后端服务
npm run dev
```

后端应该在 `http://localhost:5000` 启动

### 步骤 4: 前端设置

打开新的终端窗口：

```bash
cd frontend

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

前端应该在 `http://localhost:3000` 启动

### 步骤 5: 访问应用

1. 打开浏览器访问 `http://localhost:3000`
2. 点击"立即注册"创建账号
3. 注册成功后自动登录
4. 开始上传和管理文件！

## 🎯 测试功能

### 使用预置测试账号（如果执行了种子数据脚本）

**管理员账号**:
- 邮箱: `admin@example.com`
- 密码: `123456`

**普通用户账号**:
- 邮箱: `test@example.com`
- 密码: `123456`

### 测试文件上传

1. 准备一个 PDF 文件或 Excel 文件
2. 点击"上传文件"按钮
3. 拖拽文件或点击选择文件
4. 点击"开始上传"
5. 查看上传成功的文件

### 测试文件分析

1. 上传一个 Excel 文件（包含数值数据）
2. 点击文件列表中的"查看"按钮
3. 在文件详情页查看数据预览
4. 切换到"数据分析"或"统计信息"标签页
5. 查看自动生成的统计摘要

## 🛠️ 常见问题解决

### 问题 1: 数据库连接失败

**错误**: `Can't reach database server`

**解决方案**:
```bash
# 检查 PostgreSQL 是否运行
# Windows
services.msc  # 查找 postgresql 服务

# macOS
brew services list

# Linux
sudo systemctl status postgresql

# 确认 .env 中的数据库 URL 正确
# 确认数据库已创建
```

### 问题 2: 端口被占用

**错误**: `Port 5000 is already in use`

**解决方案**:
```bash
# 修改后端端口
# 编辑 backend/.env
PORT=5001

# 同时需要更新前端代理配置
# 编辑 frontend/vite.config.ts
# target: 'http://localhost:5001'
```

### 问题 3: Prisma 迁移失败

**解决方案**:
```bash
cd backend

# 重置数据库（会删除所有数据）
npx prisma migrate reset

# 重新生成 Prisma Client
npm run generate

# 重新运行迁移
npm run migrate
```

### 问题 4: npm install 失败

**解决方案**:
```bash
# 清除 npm 缓存
npm cache clean --force

# 删除 node_modules 和 package-lock.json
rm -rf node_modules package-lock.json

# 重新安装
npm install

# 如果还是失败，尝试使用 yarn
npm install -g yarn
yarn install
```

## 📚 下一步

恭喜！你已经成功启动了文件管理系统。接下来你可以：

- 📖 阅读 [SETUP.md](SETUP.md) 了解详细配置
- 🏗️ 阅读 [ARCHITECTURE.md](ARCHITECTURE.md) 了解系统架构
- 🔌 阅读 [API_DOCUMENTATION.md](API_DOCUMENTATION.md) 了解 API 接口
- 🚢 阅读 [DEPLOYMENT.md](DEPLOYMENT.md) 了解生产部署

## 💡 使用提示

1. **文件格式支持**: 当前支持 PDF 和 Excel (.xlsx, .xls) 文件
2. **文件大小限制**: 默认最大 50MB，可在 `.env` 中修改 `MAX_FILE_SIZE`
3. **数据库管理**: 使用 `npm run studio` 打开 Prisma Studio 可视化管理数据库
4. **开发模式**: 前后端都支持热重载，修改代码后自动刷新

## 🆘 需要帮助？

- 查看完整文档：[README.md](README.md)
- 检查错误日志：后端终端输出
- 查看浏览器控制台：前端错误信息

祝你使用愉快！🎉

