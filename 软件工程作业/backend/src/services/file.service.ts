import fs from 'fs/promises';
import path from 'path';
import prisma from '../config/database';

const UPLOAD_DIR = process.env.UPLOAD_DIR || './uploads';

export class FileService {
  async createFile(
    userId: string,
    file: Express.Multer.File,
    categoryId?: string,
    tagIds?: string[]
  ) {
    const fileData = await prisma.file.create({
      data: {
        filename: file.filename,
        originalName: file.originalname,
        mimeType: file.mimetype,
        size: file.size,
        path: file.path,
        userId,
        categoryId,
        tags: tagIds
          ? {
              connect: tagIds.map((id) => ({ id })),
            }
          : undefined,
      },
      include: {
        category: true,
        tags: true,
        user: {
          select: {
            id: true,
            username: true,
            email: true,
          },
        },
      },
    });

    return fileData;
  }

  async getFiles(userId: string, filters?: {
    categoryId?: string;
    tagIds?: string[];
    search?: string;
  }) {
    const where: any = { userId };

    if (filters?.categoryId) {
      where.categoryId = filters.categoryId;
    }

    if (filters?.tagIds && filters.tagIds.length > 0) {
      where.tags = {
        some: {
          id: { in: filters.tagIds },
        },
      };
    }

    if (filters?.search) {
      where.OR = [
        { originalName: { contains: filters.search, mode: 'insensitive' } },
        { description: { contains: filters.search, mode: 'insensitive' } },
      ];
    }

    return await prisma.file.findMany({
      where,
      include: {
        category: true,
        tags: true,
        user: {
          select: {
            id: true,
            username: true,
            email: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async getFileById(id: string, userId: string) {
    const file = await prisma.file.findFirst({
      where: { id, userId },
      include: {
        category: true,
        tags: true,
        user: {
          select: {
            id: true,
            username: true,
            email: true,
          },
        },
      },
    });

    return file;
  }

  async updateFile(
    id: string,
    userId: string,
    data: {
      description?: string;
      categoryId?: string;
      tagIds?: string[];
    }
  ) {
    // Verify ownership
    const file = await prisma.file.findFirst({
      where: { id, userId },
    });

    if (!file) {
      throw new Error('File not found');
    }

    return await prisma.file.update({
      where: { id },
      data: {
        description: data.description,
        categoryId: data.categoryId,
        tags: data.tagIds
          ? {
              set: data.tagIds.map((id) => ({ id })),
            }
          : undefined,
      },
      include: {
        category: true,
        tags: true,
      },
    });
  }

  async deleteFile(id: string, userId: string) {
    const file = await prisma.file.findFirst({
      where: { id, userId },
    });

    if (!file) {
      throw new Error('File not found');
    }

    // Delete physical file
    try {
      await fs.unlink(file.path);
    } catch (error) {
      console.error('Error deleting file:', error);
    }

    // Delete database record
    await prisma.file.delete({
      where: { id },
    });

    return { success: true };
  }
}

export default new FileService();

