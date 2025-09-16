import React from 'react';
import { Row, Col, Card, Statistic, Table, Typography, Progress, Space } from 'antd';
import { 
  BookOutlined, 
  UserOutlined, 
  FileTextOutlined, 
  BarChartOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined
} from '@ant-design/icons';

const { Title } = Typography;

const Dashboard: React.FC = () => {
  // Mock data for statistics
  const stats = [
    { title: 'Total Courses', value: 42, icon: <BookOutlined />, color: '#722ed1' },
    { title: 'Total Users', value: 1284, icon: <UserOutlined />, color: '#1890ff' },
    { title: 'Total Lessons', value: 328, icon: <FileTextOutlined />, color: '#52c41a' },
    { title: 'Total Quizzes', value: 86, icon: <BarChartOutlined />, color: '#faad14' },
  ];

  // Mock data for recent activity
  const recentActivityData = [
    { key: '1', user: 'John Doe', action: 'Enrolled in React Course', time: '2 minutes ago' },
    { key: '2', user: 'Jane Smith', action: 'Completed JavaScript Quiz', time: '15 minutes ago' },
    { key: '3', user: 'Robert Johnson', action: 'Posted a comment', time: '1 hour ago' },
    { key: '4', user: 'Emily Davis', action: 'Started Python Course', time: '2 hours ago' },
    { key: '5', user: 'Michael Wilson', action: 'Uploaded assignment', time: '3 hours ago' },
  ];

  const recentActivityColumns = [
    {
      title: 'User',
      dataIndex: 'user',
      key: 'user',
    },
    {
      title: 'Action',
      dataIndex: 'action',
      key: 'action',
    },
    {
      title: 'Time',
      dataIndex: 'time',
      key: 'time',
    },
  ];

  // Mock data for course progress
  const courseProgressData = [
    { name: 'JavaScript Basics', progress: 85, students: 124 },
    { name: 'React Development', progress: 72, students: 98 },
    { name: 'UI/UX Design', progress: 68, students: 76 },
    { name: 'Python Advanced', progress: 45, students: 52 },
    { name: 'Data Science', progress: 32, students: 38 },
  ];

  return (
    <div>
      <Title level={2} style={{ marginBottom: 24 }}>Dashboard</Title>
      
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        {stats.map((stat, index) => (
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
          <Card title="Recent Activity" style={{ height: '100%' }}>
            <Table 
              dataSource={recentActivityData} 
              columns={recentActivityColumns} 
              pagination={false} 
              size="small"
            />
          </Card>
        </Col>
        
        <Col span={8}>
          <Card title="System Status" style={{ height: '100%' }}>
            <Space direction="vertical" style={{ width: '100%' }}>
              <div>
                <div>Server Status</div>
                <Typography.Text type="success">Operational</Typography.Text>
              </div>
              <div>
                <div>Database</div>
                <Typography.Text type="success">Connected</Typography.Text>
              </div>
              <div>
                <div>API Response Time</div>
                <Typography.Text type="success">120ms</Typography.Text>
              </div>
              <div>
                <div>Storage</div>
                <Progress percent={65} size="small" />
              </div>
            </Space>
          </Card>
        </Col>
      </Row>
      
      <Row gutter={[16, 16]}>
        <Col span={24}>
          <Card title="Course Progress Overview">
            <Table 
              dataSource={courseProgressData.map((item, index) => ({ ...item, key: index }))}
              columns={[
                {
                  title: 'Course Name',
                  dataIndex: 'name',
                  key: 'name',
                },
                {
                  title: 'Students',
                  dataIndex: 'students',
                  key: 'students',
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
              ]}
              pagination={false}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;