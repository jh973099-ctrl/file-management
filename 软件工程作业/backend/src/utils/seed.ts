import prisma from '../config/database';
import bcrypt from 'bcryptjs';

/**
 * 数据库种子数据脚本
 * 用于初始化测试数据
 */

async function main() {
  console.log('🌱 开始初始化数据库种子数据...');

  // 清除现有数据（可选，开发环境使用）
  if (process.env.NODE_ENV === 'development') {
    console.log('清除现有数据...');
    await prisma.fileShare.deleteMany();
    await prisma.file.deleteMany();
    await prisma.tag.deleteMany();
    await prisma.category.deleteMany();
    await prisma.user.deleteMany();
  }

  // 创建测试用户
  console.log('创建测试用户...');
  const hashedPassword = await bcrypt.hash('123456', 10);

  const adminUser = await prisma.user.create({
    data: {
      email: 'admin@example.com',
      username: 'admin',
      password: hashedPassword,
      role: 'ADMIN',
    },
  });

  const testUser = await prisma.user.create({
    data: {
      email: 'test@example.com',
      username: 'testuser',
      password: hashedPassword,
      role: 'USER',
    },
  });

  console.log(`✅ 创建用户: ${adminUser.username}, ${testUser.username}`);

  // 创建文件分类
  console.log('创建文件分类...');
  const categories = await Promise.all([
    prisma.category.create({
      data: {
        name: '财务报表',
        description: '财务相关的文档和表格',
        color: '#1890ff',
      },
    }),
    prisma.category.create({
      data: {
        name: '合同文档',
        description: '各类合同和协议',
        color: '#52c41a',
      },
    }),
    prisma.category.create({
      data: {
        name: '项目资料',
        description: '项目相关文档',
        color: '#faad14',
      },
    }),
  ]);

  console.log(`✅ 创建 ${categories.length} 个分类`);

  // 创建标签
  console.log('创建标签...');
  const tags = await Promise.all([
    prisma.tag.create({
      data: {
        name: '重要',
        color: '#f5222d',
      },
    }),
    prisma.tag.create({
      data: {
        name: '待处理',
        color: '#fa8c16',
      },
    }),
    prisma.tag.create({
      data: {
        name: '已完成',
        color: '#52c41a',
      },
    }),
    prisma.tag.create({
      data: {
        name: '归档',
        color: '#8c8c8c',
      },
    }),
  ]);

  console.log(`✅ 创建 ${tags.length} 个标签`);

  console.log('\n🎉 数据库种子数据初始化完成！\n');
  console.log('测试账号:');
  console.log('管理员 - email: admin@example.com, password: 123456');
  console.log('普通用户 - email: test@example.com, password: 123456');
}

main()
  .catch((e) => {
    console.error('❌ 初始化失败:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

