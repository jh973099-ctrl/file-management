# 部署指南

## 生产环境部署

### 前提条件

- Node.js 18+ 运行环境
- PostgreSQL 14+ 数据库
- Nginx 或其他 Web 服务器（可选）
- 域名和 SSL 证书（生产环境推荐）

## 后端部署

### 1. 环境准备

```bash
# 克隆代码
git clone <repository-url>
cd file-management-system/backend

# 安装依赖
npm install --production

# 配置生产环境变量
cp .env.example .env
```

### 2. 配置生产环境变量

编辑 `.env` 文件：

```env
NODE_ENV=production
PORT=5000

# 生产数据库
DATABASE_URL="postgresql://username:password@host:5432/database"

# 强密钥（使用随机生成）
JWT_SECRET="your-super-secret-production-key-min-32-chars"
JWT_EXPIRES_IN=7d

# 文件配置
MAX_FILE_SIZE=52428800
UPLOAD_DIR=/var/www/uploads

# CORS 配置
CORS_ORIGIN=https://yourdomain.com
```

### 3. 数据库迁移

```bash
# 运行 Prisma 生成
npm run generate

# 执行数据库迁移
npm run migrate
```

### 4. 构建项目

```bash
npm run build
```

### 5. 使用 PM2 启动服务

```bash
# 安装 PM2
npm install -g pm2

# 启动应用
pm2 start dist/index.js --name file-management-backend

# 设置开机自启
pm2 startup
pm2 save
```

### 6. Nginx 反向代理配置（可选）

创建 `/etc/nginx/sites-available/file-management`：

```nginx
server {
    listen 80;
    server_name api.yourdomain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    client_max_body_size 50M;
}
```

启用配置：

```bash
sudo ln -s /etc/nginx/sites-available/file-management /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

## 前端部署

### 1. 环境准备

```bash
cd frontend

# 安装依赖
npm install

# 创建环境变量文件
echo "VITE_API_BASE_URL=https://api.yourdomain.com" > .env.production
```

### 2. 构建生产版本

```bash
npm run build
```

这将在 `dist` 目录生成优化后的静态文件。

### 3. 部署静态文件

#### 方式 1: Nginx 托管

```nginx
server {
    listen 80;
    server_name yourdomain.com;
    root /var/www/file-management/frontend/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api {
        proxy_pass http://localhost:5000;
        # ... 其他代理配置
    }

    client_max_body_size 50M;
}
```

复制文件到服务器：

```bash
sudo mkdir -p /var/www/file-management/frontend
sudo cp -r dist/* /var/www/file-management/frontend/
```

#### 方式 2: Vercel 部署

```bash
npm install -g vercel
vercel --prod
```

#### 方式 3: Docker 部署

创建 `Dockerfile`：

```dockerfile
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

## Docker 部署（推荐）

### 完整 Docker Compose 配置

创建 `docker-compose.yml`：

```yaml
version: '3.8'

services:
  postgres:
    image: postgres:14-alpine
    environment:
      POSTGRES_USER: filemanager
      POSTGRES_PASSWORD: secure_password
      POSTGRES_DB: file_management
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

  backend:
    build: ./backend
    environment:
      DATABASE_URL: postgresql://filemanager:secure_password@postgres:5432/file_management
      JWT_SECRET: your-production-secret-key
      NODE_ENV: production
    volumes:
      - uploads:/app/uploads
    ports:
      - "5000:5000"
    depends_on:
      - postgres

  frontend:
    build: ./frontend
    ports:
      - "80:80"
    depends_on:
      - backend

volumes:
  postgres_data:
  uploads:
```

启动服务：

```bash
docker-compose up -d
```

## SSL/HTTPS 配置

使用 Let's Encrypt 获取免费 SSL 证书：

```bash
# 安装 Certbot
sudo apt install certbot python3-certbot-nginx

# 获取证书
sudo certbot --nginx -d yourdomain.com -d api.yourdomain.com

# 自动续期
sudo certbot renew --dry-run
```

## 监控与日志

### PM2 监控

```bash
# 查看日志
pm2 logs file-management-backend

# 监控状态
pm2 monit

# 查看详细信息
pm2 show file-management-backend
```

### 日志管理

配置日志轮转 `/etc/logrotate.d/file-management`：

```
/var/log/file-management/*.log {
    daily
    rotate 14
    compress
    delaycompress
    notifempty
    create 0640 www-data www-data
    sharedscripts
}
```

## 安全建议

1. **环境变量安全**
   - 使用强随机密钥
   - 不要将 `.env` 提交到版本控制

2. **数据库安全**
   - 使用强密码
   - 限制数据库访问权限
   - 定期备份

3. **文件上传安全**
   - 验证文件类型
   - 限制文件大小
   - 使用病毒扫描（可选）

4. **HTTPS**
   - 强制使用 HTTPS
   - 配置 HSTS

5. **防火墙**
   - 只开放必要端口
   - 配置 fail2ban

## 备份策略

### 数据库备份

```bash
# 创建备份脚本 /usr/local/bin/backup-db.sh
#!/bin/bash
BACKUP_DIR=/var/backups/postgres
DATE=$(date +%Y%m%d_%H%M%S)
pg_dump -U filemanager file_management > $BACKUP_DIR/backup_$DATE.sql
find $BACKUP_DIR -mtime +7 -delete

# 添加 cron 任务
0 2 * * * /usr/local/bin/backup-db.sh
```

### 文件备份

```bash
# 备份上传文件
tar -czf /var/backups/uploads_$(date +%Y%m%d).tar.gz /var/www/uploads
```

## 性能优化

1. **数据库连接池**: Prisma 默认已配置
2. **文件缓存**: 使用 Nginx 缓存静态文件
3. **CDN**: 将前端静态资源托管到 CDN
4. **压缩**: 启用 gzip/brotli 压缩
5. **负载均衡**: 多实例部署时使用负载均衡器

## 故障排除

### 常见问题

1. **502 Bad Gateway**
   - 检查后端服务是否运行
   - 检查 Nginx 配置

2. **数据库连接失败**
   - 验证 DATABASE_URL
   - 检查数据库服务状态

3. **文件上传失败**
   - 检查 uploads 目录权限
   - 验证 MAX_FILE_SIZE 配置

## 扩展部署

### 云服务部署选项

- **AWS**: EC2 + RDS + S3
- **Azure**: App Service + Azure Database for PostgreSQL
- **Google Cloud**: Cloud Run + Cloud SQL
- **阿里云**: ECS + RDS + OSS

根据实际需求选择合适的云服务提供商。

### Kubernetes 部署（高级）

创建 `k8s` 目录并添加以下文件：

**deployment.yaml**:
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: file-management-backend
spec:
  replicas: 3
  selector:
    matchLabels:
      app: file-management-backend
  template:
    metadata:
      labels:
        app: file-management-backend
    spec:
      containers:
      - name: backend
        image: your-registry/file-management-backend:latest
        ports:
        - containerPort: 5000
        env:
        - name: DATABASE_URL
          valueFrom:
            secretKeyRef:
              name: db-secret
              key: url
        - name: JWT_SECRET
          valueFrom:
            secretKeyRef:
              name: jwt-secret
              key: secret
```

**service.yaml**:
```yaml
apiVersion: v1
kind: Service
metadata:
  name: file-management-backend
spec:
  selector:
    app: file-management-backend
  ports:
  - port: 80
    targetPort: 5000
  type: LoadBalancer
```

部署到 Kubernetes：

```bash
kubectl apply -f k8s/
```

