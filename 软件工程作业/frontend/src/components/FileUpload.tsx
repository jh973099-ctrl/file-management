import React, { useState } from 'react';
import { Upload, message, Button, Space } from 'antd';
import { InboxOutlined, UploadOutlined } from '@ant-design/icons';
import { fileApi } from '../api/file';

const { Dragger } = Upload;

interface FileUploadProps {
  onSuccess?: () => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ onSuccess }) => {
  const [fileList, setFileList] = useState<any[]>([]);
  const [uploading, setUploading] = useState(false);

  const handleUpload = async () => {
    if (fileList.length === 0) {
      message.warning('请先选择文件');
      return;
    }

    setUploading(true);

    try {
      if (fileList.length === 1) {
        await fileApi.uploadFile(fileList[0]);
        message.success('文件上传成功');
      } else {
        await fileApi.uploadMultiple(fileList);
        message.success('文件批量上传成功');
      }

      setFileList([]);
      onSuccess?.();
    } catch (error: any) {
      message.error(error.response?.data?.error || '上传失败');
    } finally {
      setUploading(false);
    }
  };

  const uploadProps = {
    onRemove: (file: any) => {
      const index = fileList.indexOf(file);
      const newFileList = fileList.slice();
      newFileList.splice(index, 1);
      setFileList(newFileList);
    },
    beforeUpload: (file: File) => {
      const isPDF = file.type === 'application/pdf';
      const isExcel =
        file.type === 'application/vnd.ms-excel' ||
        file.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';

      if (!isPDF && !isExcel) {
        message.error('只能上传 PDF 或 Excel 文件！');
        return false;
      }

      const isLt50M = file.size / 1024 / 1024 < 50;
      if (!isLt50M) {
        message.error('文件大小不能超过 50MB！');
        return false;
      }

      setFileList((prev) => [...prev, file]);
      return false;
    },
    fileList: fileList.map((file, index) => ({
      uid: `${index}`,
      name: file.name,
      status: 'done',
      originFileObj: file,
    })),
    multiple: true,
  };

  return (
    <div>
      <Dragger {...uploadProps}>
        <p className="ant-upload-drag-icon">
          <InboxOutlined />
        </p>
        <p className="ant-upload-text">点击或拖拽文件到此区域上传</p>
        <p className="ant-upload-hint">
          支持单个或批量上传。仅支持 PDF 和 Excel 文件，单个文件不超过 50MB。
        </p>
      </Dragger>

      <Space style={{ marginTop: 16, width: '100%', justifyContent: 'flex-end' }}>
        <Button
          type="primary"
          onClick={handleUpload}
          disabled={fileList.length === 0}
          loading={uploading}
          icon={<UploadOutlined />}
        >
          {uploading ? '上传中' : '开始上传'}
        </Button>
      </Space>
    </div>
  );
};

export default FileUpload;

