import { Response } from 'express';
import { FileUploadRequest, AuthenticatedRequest } from '../types';
import fileService from '../services/file.service';
import path from 'path';

export class FileController {
  async upload(req: FileUploadRequest, res: Response) {
    try {
      const userId = req.user?.id;

      if (!userId) {
        return res.status(401).json({ error: 'Unauthorized' });
      }

      const file = req.file;

      if (!file) {
        return res.status(400).json({ error: 'No file uploaded' });
      }

      const { categoryId, tagIds } = req.body;

      const fileData = await fileService.createFile(
        userId,
        file,
        categoryId,
        tagIds ? JSON.parse(tagIds) : undefined
      );

      res.status(201).json({
        message: 'File uploaded successfully',
        data: fileData,
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  async uploadMultiple(req: FileUploadRequest, res: Response) {
    try {
      const userId = req.user?.id;

      if (!userId) {
        return res.status(401).json({ error: 'Unauthorized' });
      }

      const files = req.files as Express.Multer.File[];

      if (!files || files.length === 0) {
        return res.status(400).json({ error: 'No files uploaded' });
      }

      const { categoryId, tagIds } = req.body;
      const parsedTagIds = tagIds ? JSON.parse(tagIds) : undefined;

      const uploadedFiles = await Promise.all(
        files.map((file) => fileService.createFile(userId, file, categoryId, parsedTagIds))
      );

      res.status(201).json({
        message: 'Files uploaded successfully',
        data: uploadedFiles,
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  async getFiles(req: AuthenticatedRequest, res: Response) {
    try {
      const userId = req.user?.id;

      if (!userId) {
        return res.status(401).json({ error: 'Unauthorized' });
      }

      const { categoryId, tagIds, search } = req.query;

      const files = await fileService.getFiles(userId, {
        categoryId: categoryId as string,
        tagIds: tagIds ? (tagIds as string).split(',') : undefined,
        search: search as string,
      });

      res.json({ data: files });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  async getFileById(req: AuthenticatedRequest, res: Response) {
    try {
      const userId = req.user?.id;
      const { id } = req.params;

      if (!userId) {
        return res.status(401).json({ error: 'Unauthorized' });
      }

      const file = await fileService.getFileById(id, userId);

      if (!file) {
        return res.status(404).json({ error: 'File not found' });
      }

      res.json({ data: file });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  async updateFile(req: AuthenticatedRequest, res: Response) {
    try {
      const userId = req.user?.id;
      const { id } = req.params;
      const { description, categoryId, tagIds } = req.body;

      if (!userId) {
        return res.status(401).json({ error: 'Unauthorized' });
      }

      const file = await fileService.updateFile(id, userId, {
        description,
        categoryId,
        tagIds,
      });

      res.json({
        message: 'File updated successfully',
        data: file,
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  async deleteFile(req: AuthenticatedRequest, res: Response) {
    try {
      const userId = req.user?.id;
      const { id } = req.params;

      if (!userId) {
        return res.status(401).json({ error: 'Unauthorized' });
      }

      await fileService.deleteFile(id, userId);

      res.json({ message: 'File deleted successfully' });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  async downloadFile(req: AuthenticatedRequest, res: Response) {
    try {
      const userId = req.user?.id;
      const { id } = req.params;

      if (!userId) {
        return res.status(401).json({ error: 'Unauthorized' });
      }

      const file = await fileService.getFileById(id, userId);

      if (!file) {
        return res.status(404).json({ error: 'File not found' });
      }

      res.download(file.path, file.originalName);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
}

export default new FileController();

