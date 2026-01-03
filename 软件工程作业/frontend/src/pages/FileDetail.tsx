import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Card,
  Descriptions,
  Button,
  Space,
  message,
  Tabs,
  Spin,
} from 'antd';
import {
  ArrowLeftOutlined,
  DownloadOutlined,
} from '@ant-design/icons';
import { fileApi } from '../api/file';
import { analysisApi } from '../api/analysis';
import { File, ExcelAnalysis, PDFAnalysis } from '../types';
import ExcelPreview from '../components/ExcelPreview';
import PDFPreview from '../components/PDFPreview';

const FileDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<ExcelAnalysis | PDFAnalysis | null>(null);

  useEffect(() => {
    if (id) {
      loadFile(id);
    }
  }, [id]);

  const loadFile = async (fileId: string) => {
    setLoading(true);
    try {
      const data = await fileApi.getFileById(fileId);
      setFile(data);

      // Load analysis based on file type
      if (data.mimeType.includes('spreadsheet') || data.mimeType.includes('excel')) {
        const excelAnalysis = await analysisApi.analyzeExcel(fileId);
        setAnalysis(excelAnalysis);
      } else if (data.mimeType.includes('pdf')) {
        const pdfAnalysis = await analysisApi.analyzePDF(fileId);
        setAnalysis(pdfAnalysis);
      }
    } catch (error) {
      message.error('加载文件失败');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async () => {
    if (file) {
      try {
        await fileApi.downloadFile(file.id, file.originalName);
        message.success('下载成功');
      } catch (error) {
        message.error('下载失败');
      }
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  };

  if (loading || !file) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <Spin size="large" />
      </div>
    );
  }

  const isPDF = file.mimeType.includes('pdf');
  const isExcel = file.mimeType.includes('spreadsheet') || file.mimeType.includes('excel');

  return (
    <div>
      <Space style={{ marginBottom: 16 }}>
        <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/files')}>
          返回
        </Button>
        <Button
          type="primary"
          icon={<DownloadOutlined />}
          onClick={handleDownload}
        >
          下载文件
        </Button>
      </Space>

      <Card title="文件信息">
        <Descriptions bordered column={2}>
          <Descriptions.Item label="文件名">
            {file.originalName}
          </Descriptions.Item>
          <Descriptions.Item label="文件类型">
            {file.mimeType}
          </Descriptions.Item>
          <Descriptions.Item label="文件大小">
            {formatFileSize(file.size)}
          </Descriptions.Item>
          <Descriptions.Item label="上传时间">
            {new Date(file.createdAt).toLocaleString('zh-CN')}
          </Descriptions.Item>
          <Descriptions.Item label="上传者">
            {file.user.username}
          </Descriptions.Item>
        </Descriptions>
      </Card>

      <Card style={{ marginTop: 16 }} title="文件预览与分析">
        <Tabs
          defaultActiveKey="preview"
          items={[
            {
              key: 'preview',
              label: '预览',
              children: (
                <div>
                  {isExcel && analysis && (
                    <ExcelPreview fileId={file.id} analysis={analysis as ExcelAnalysis} />
                  )}
                  {isPDF && (
                    <PDFPreview fileId={file.id} />
                  )}
                  {!isExcel && !isPDF && (
                    <div style={{ textAlign: 'center', padding: '50px' }}>
                      该文件类型暂不支持预览
                    </div>
                  )}
                </div>
              ),
            },
            isExcel && {
              key: 'analysis',
              label: '数据分析',
              children: analysis && (
                <div>
                  <Descriptions bordered column={2}>
                    <Descriptions.Item label="工作表数量">
                      {(analysis as ExcelAnalysis).sheets.length}
                    </Descriptions.Item>
                    <Descriptions.Item label="数据行数">
                      {(analysis as ExcelAnalysis).rowCount}
                    </Descriptions.Item>
                    <Descriptions.Item label="数据列数">
                      {(analysis as ExcelAnalysis).columnCount}
                    </Descriptions.Item>
                  </Descriptions>
                </div>
              ),
            },
            isPDF && {
              key: 'pdfInfo',
              label: 'PDF信息',
              children: analysis && (
                <Descriptions bordered>
                  <Descriptions.Item label="页数">
                    {(analysis as PDFAnalysis).pageCount}
                  </Descriptions.Item>
                </Descriptions>
              ),
            },
          ].filter(Boolean)}
        />
      </Card>
    </div>
  );
};

export default FileDetail;

