import React, { useState } from 'react';
import { 
  Card, 
  Row, 
  Col, 
  Statistic, 
  Table, 
  DatePicker, 
  Select, 
  Button,
  Typography,
  Progress,
  Space
} from 'antd';
import { 
  BarChartOutlined, 
  UserOutlined, 
  BookOutlined, 
  FileTextOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined
} from '@ant-design/icons';
import type { RangePickerProps } from 'antd/es/date-picker';

const { Title } = Typography;
const { RangePicker } = DatePicker;
const { Option } = Select;

// Mock data for statistics
const statsData = [
  { title: 'Total Revenue', value: '$12,450', icon: <BarChartOutlined />, color: '#722ed1' },
  { title: 'New Users', value: 142, icon: <UserOutlined />, color: '#1890ff' },
  { title: 'Courses Sold', value: 86, icon: <BookOutlined />, color: '#52c41a' },
  { title: 'Quiz Attempts', value: 324, icon: <FileTextOutlined />, color: '#faad14' },
];

// Mock data for revenue chart
const revenueData = [
  { month: 'Jan', revenue: 4000 },
  { month: 'Feb', revenue: 3000 },
  { month: 'Mar', revenue: 2000 },
  { month: 'Apr', revenue: 2780 },
  { month: 'May', revenue: 1890 },
  { month: 'Jun', revenue: 2390 },
];

// Mock data for popular courses
const popularCoursesData = [
  { id: '1', name: 'Modern JavaScript', students: 124, revenue: 2480 },
  { id: '2', name: 'React Development', students: 98, revenue: 1960 },
  { id: '3', name: 'UI/UX Design', students: 76, revenue: 1520 },
  { id: '4', name: 'Python Advanced', students: 52, revenue: 1040 },
  { id: '5', name: 'Data Science', students: 38, revenue: 760 },
];

// Mock data for user activity
const userActivityData = [
  { id: '1', user: 'John Doe', course: 'React Development', progress: 85, lastActive: '2025-09-15' },
  { id: '2', user: 'Jane Smith', course: 'JavaScript Basics', progress: 72, lastActive: '2025-09-14' },
  { id: '3', user: 'Robert Johnson', course: 'UI/UX Design', progress: 68, lastActive: '2025-09-14' },
  { id: '4', user: 'Emily Davis', course: 'Python Advanced', progress: 45, lastActive: '2025-09-13' },
  { id: '5', user: 'Michael Wilson', course: 'Data Science', progress: 32, lastActive: '2025-09-12' },
];

const Reports: React.FC = () => {
  const [dateRange, setDateRange] = useState<RangePickerProps['value']>(null);

  const handleDateRangeChange = (dates: RangePickerProps['value']) => {
    setDateRange(dates);
  };

  const popularCoursesColumns = [
    {
      title: 'Course Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Students',
      dataIndex: 'students',
      key: 'students',
      sorter: (a: any, b: any) => a.students - b.students,
    },
    {
      title: 'Revenue',
      dataIndex: 'revenue',
      key: 'revenue',
      sorter: (a: any, b: any) => a.revenue - b.revenue,
      render: (revenue: number) => `$${revenue}`,
    },
  ];

  const userActivityColumns = [
    {
      title: 'User',
      dataIndex: 'user',
      key: 'user',
    },
    {
      title: 'Course',
      dataIndex: 'course',
      key: 'course',
    },
    {
      title: 'Progress',
      dataIndex: 'progress',
      key: 'progress',
      render: (progress: number) => (
        <div>
          <Progress percent={progress} size="small" />
        </div>
      ),
    },
    {
      title: 'Last Active',
      dataIndex: 'lastActive',
      key: 'lastActive',
    },
  ];

  return (
    <div>
      <Row justify="space-between" align="middle" style={{ marginBottom: 24 }}>
        <Col>
          <Title level={2} style={{ margin: 0 }}>Reports & Analytics</Title>
        </Col>
        <Col>
          <Space>
            <RangePicker onChange={handleDateRangeChange} />
            <Select defaultValue="monthly" style={{ width: 120 }}>
              <Option value="daily">Daily</Option>
              <Option value="weekly">Weekly</Option>
              <Option value="monthly">Monthly</Option>
              <Option value="yearly">Yearly</Option>
            </Select>
            <Button type="primary">Export Report</Button>
          </Space>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        {statsData.map((stat, index) => (
          <Col span={6} key={index}>
            <Card>
              <Statistic
                title={stat.title}
                value={stat.value}
                prefix={stat.icon}
                valueStyle={{ color: stat.color }}
              />
            </Card>
          </Col>
        ))}
      </Row>

      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col span={16}>
          <Card title="Revenue Overview">
            <div style={{ height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Typography.Text type="secondary">Revenue chart visualization would go here</Typography.Text>
            </div>
          </Card>
        </Col>
        
        <Col span={8}>
          <Card title="Top Performing Courses">
            <Table 
              dataSource={popularCoursesData} 
              columns={popularCoursesColumns} 
              pagination={false} 
              size="small"
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col span={24}>
          <Card title="User Activity">
            <Table 
              dataSource={userActivityData} 
              columns={userActivityColumns} 
              pagination={{ pageSize: 5 }}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Reports;