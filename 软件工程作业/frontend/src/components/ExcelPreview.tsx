import React, { useState, useEffect } from 'react';
import { Table, Select, Card, Statistic, Row, Col, Tabs } from 'antd';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { ExcelAnalysis } from '../types';
import { analysisApi } from '../api/analysis';

interface ExcelPreviewProps {
  fileId: string;
  analysis: ExcelAnalysis;
}

const ExcelPreview: React.FC<ExcelPreviewProps> = ({ fileId, analysis }) => {
  const [selectedSheet, setSelectedSheet] = useState<string>(analysis.sheets[0]);
  const [sheetData, setSheetData] = useState<any[]>([]);

  useEffect(() => {
    loadSheetData(selectedSheet);
  }, [selectedSheet]);

  const loadSheetData = async (sheetName: string) => {
    try {
      const result = await analysisApi.getExcelData(fileId, sheetName);
      setSheetData(result.data);
    } catch (error) {
      console.error('Failed to load sheet data:', error);
    }
  };

  // Generate table columns from first row (headers)
  const columns =
    sheetData.length > 0
      ? sheetData[0].map((header: any, index: number) => ({
          title: String(header || `Column ${index + 1}`),
          dataIndex: index,
          key: index,
          ellipsis: true,
        }))
      : [];

  // Generate table data (skip header row)
  const tableData = sheetData.slice(1).map((row, rowIndex) => {
    const rowData: any = { key: rowIndex };
    row.forEach((cell: any, colIndex: number) => {
      rowData[colIndex] = cell;
    });
    return rowData;
  });

  return (
    <div>
      <Tabs
        items={[
          {
            key: 'data',
            label: '数据预览',
            children: (
              <div>
                {analysis.sheets.length > 1 && (
                  <div style={{ marginBottom: 16 }}>
                    <Select
                      value={selectedSheet}
                      onChange={setSelectedSheet}
                      style={{ width: 200 }}
                    >
                      {analysis.sheets.map((sheet) => (
                        <Select.Option key={sheet} value={sheet}>
                          {sheet}
                        </Select.Option>
                      ))}
                    </Select>
                  </div>
                )}

                <Table
                  columns={columns}
                  dataSource={tableData}
                  pagination={{ pageSize: 20 }}
                  scroll={{ x: 'max-content' }}
                  size="small"
                />
              </div>
            ),
          },
          {
            key: 'stats',
            label: '统计信息',
            children: (
              <div>
                <Row gutter={[16, 16]}>
                  <Col span={8}>
                    <Card>
                      <Statistic title="总行数" value={analysis.rowCount} />
                    </Card>
                  </Col>
                  <Col span={8}>
                    <Card>
                      <Statistic title="总列数" value={analysis.columnCount} />
                    </Card>
                  </Col>
                  <Col span={8}>
                    <Card>
                      <Statistic
                        title="数值列数"
                        value={Object.keys(analysis.summary.numericColumns).length}
                      />
                    </Card>
                  </Col>
                </Row>

                {Object.keys(analysis.summary.numericColumns).length > 0 && (
                  <Card title="数值列统计" style={{ marginTop: 16 }}>
                    <Table
                      dataSource={Object.entries(analysis.summary.numericColumns).map(
                        ([name, stats]) => ({
                          key: name,
                          column: name,
                          ...stats,
                        })
                      )}
                      columns={[
                        { title: '列名', dataIndex: 'column', key: 'column' },
                        { title: '最小值', dataIndex: 'min', key: 'min', render: (v) => v?.toFixed(2) },
                        { title: '最大值', dataIndex: 'max', key: 'max', render: (v) => v?.toFixed(2) },
                        { title: '平均值', dataIndex: 'avg', key: 'avg', render: (v) => v?.toFixed(2) },
                        { title: '总和', dataIndex: 'sum', key: 'sum', render: (v) => v?.toFixed(2) },
                        { title: '计数', dataIndex: 'count', key: 'count' },
                      ]}
                      pagination={false}
                    />
                  </Card>
                )}
              </div>
            ),
          },
        ]}
      />
    </div>
  );
};

export default ExcelPreview;

