import React, { useState } from 'react';
import { Card, Button, Space, Input } from 'antd';
import { LeftOutlined, RightOutlined } from '@ant-design/icons';

interface PDFPreviewProps {
  fileId: string;
}

const PDFPreview: React.FC<PDFPreviewProps> = ({ fileId }) => {
  const [pageNumber, setPageNumber] = useState(1);

  // Note: For a full PDF preview, you would use react-pdf library
  // This is a simplified version showing the structure

  return (
    <Card>
      <div style={{ textAlign: 'center' }}>
        <p style={{ color: '#999', fontSize: '16px', padding: '50px' }}>
          PDF 预览功能
          <br />
          <br />
          完整的 PDF 预览需要集成 react-pdf 或 PDF.js 库
          <br />
          当前显示为占位符
        </p>

        <Space>
          <Button
            icon={<LeftOutlined />}
            onClick={() => setPageNumber(Math.max(1, pageNumber - 1))}
            disabled={pageNumber <= 1}
          >
            上一页
          </Button>

          <Input
            value={pageNumber}
            onChange={(e) => setPageNumber(Number(e.target.value) || 1)}
            style={{ width: 60, textAlign: 'center' }}
          />

          <Button
            icon={<RightOutlined />}
            onClick={() => setPageNumber(pageNumber + 1)}
          >
            下一页
          </Button>
        </Space>
      </div>
    </Card>
  );
};

export default PDFPreview;

