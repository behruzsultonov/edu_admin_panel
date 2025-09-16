import React, { useState } from 'react';
import { 
  Table, 
  Button, 
  Space, 
  Tag, 
  Modal, 
  Form, 
  Input, 
  Select, 
  InputNumber, 
  message, 
  Typography,
  Card,
  Row,
  Col,
  Switch
} from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, EyeOutlined } from '@ant-design/icons';

const { Title } = Typography;
const { Option } = Select;
const { TextArea } = Input;

// Mock data for lessons
const mockLessons = [
  {
    id: '1001',
    title: 'What is JavaScript',
    course: 'Modern JavaScript - From Zero to Junior Specialist',
    section: 'Introduction to JavaScript',
    type: 'video',
    duration: 600,
    status: 'active',
    isFree: true,
  },
  {
    id: '1002',
    title: 'Variables and Data Types',
    course: 'Modern JavaScript - From Zero to Junior Specialist',
    section: 'Introduction to JavaScript',
    type: 'video',
    duration: 800,
    status: 'active',
    isFree: true,
  },
  {
    id: '1003',
    title: 'DOM Basics',
    course: 'Modern JavaScript - From Zero to Junior Specialist',
    section: 'Working with DOM',
    type: 'video',
    duration: 900,
    status: 'active',
    isFree: false,
  },
  {
    id: '1004',
    title: 'JavaScript Events',
    course: 'Modern JavaScript - From Zero to Junior Specialist',
    section: 'Working with DOM',
    type: 'video',
    duration: 750,
    status: 'active',
    isFree: false,
  },
  {
    id: '2001',
    title: 'Singleton Pattern',
    course: 'JavaScript Professional - Advanced Concepts',
    section: 'Design Patterns',
    type: 'video',
    duration: 800,
    status: 'active',
    isFree: true,
  },
];

const Lessons: React.FC = () => {
  const [lessons, setLessons] = useState(mockLessons);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingLesson, setEditingLesson] = useState<any>(null);
  const [form] = Form.useForm();

  const handleAddLesson = () => {
    setEditingLesson(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEditLesson = (lesson: any) => {
    setEditingLesson(lesson);
    form.setFieldsValue(lesson);
    setIsModalVisible(true);
  };

  const handleDeleteLesson = (id: string) => {
    Modal.confirm({
      title: 'Confirm Delete',
      content: 'Are you sure you want to delete this lesson?',
      onOk: () => {
        setLessons(lessons.filter(lesson => lesson.id !== id));
        message.success('Lesson deleted successfully');
      },
    });
  };

  const handleModalOk = () => {
    form.validateFields().then(values => {
      if (editingLesson) {
        // Update existing lesson
        setLessons(lessons.map(lesson => 
          lesson.id === editingLesson.id ? { ...values, id: editingLesson.id } : lesson
        ));
        message.success('Lesson updated successfully');
      } else {
        // Add new lesson
        const newLesson = { ...values, id: `${lessons.length + 1}` };
        setLessons([...lessons, newLesson]);
        message.success('Lesson added successfully');
      }
      setIsModalVisible(false);
    });
  };

  const handleModalCancel = () => {
    setIsModalVisible(false);
  };

  const columns = [
    {
      title: 'Title',
      dataIndex: 'title',
      key: 'title',
      sorter: (a: any, b: any) => a.title.localeCompare(b.title),
    },
    {
      title: 'Course',
      dataIndex: 'course',
      key: 'course',
    },
    {
      title: 'Section',
      dataIndex: 'section',
      key: 'section',
    },
    {
      title: 'Type',
      dataIndex: 'type',
      key: 'type',
      render: (type: string) => (
        <Tag color={
          type === 'video' ? 'blue' : 
          type === 'text' ? 'green' : 
          type === 'quiz' ? 'orange' : 'purple'
        }>
          {type}
        </Tag>
      ),
    },
    {
      title: 'Duration (sec)',
      dataIndex: 'duration',
      key: 'duration',
      sorter: (a: any, b: any) => a.duration - b.duration,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={status === 'active' ? 'green' : 'volcano'}>
          {status}
        </Tag>
      ),
    },
    {
      title: 'Free',
      dataIndex: 'isFree',
      key: 'isFree',
      render: (isFree: boolean) => (
        <Switch checked={isFree} disabled />
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: any, record: any) => (
        <Space size="middle">
          <Button 
            icon={<EyeOutlined />} 
            onClick={() => message.info('View lesson details')}
          />
          <Button 
            icon={<EditOutlined />} 
            onClick={() => handleEditLesson(record)}
          />
          <Button 
            icon={<DeleteOutlined />} 
            danger 
            onClick={() => handleDeleteLesson(record.id)}
          />
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Row justify="space-between" align="middle" style={{ marginBottom: 24 }}>
        <Col>
          <Title level={2} style={{ margin: 0 }}>Lessons Management</Title>
        </Col>
        <Col>
          <Button 
            type="primary" 
            icon={<PlusOutlined />} 
            onClick={handleAddLesson}
          >
            Add Lesson
          </Button>
        </Col>
      </Row>

      <Card>
        <Table 
          dataSource={lessons} 
          columns={columns} 
          rowKey="id"
          pagination={{ pageSize: 10 }}
        />
      </Card>

      <Modal
        title={editingLesson ? "Edit Lesson" : "Add New Lesson"}
        visible={isModalVisible}
        onOk={handleModalOk}
        onCancel={handleModalCancel}
        width={600}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="title"
            label="Lesson Title"
            rules={[{ required: true, message: 'Please input lesson title!' }]}
          >
            <Input />
          </Form.Item>
          
          <Form.Item
            name="course"
            label="Course"
            rules={[{ required: true, message: 'Please select course!' }]}
          >
            <Select showSearch>
              <Option value="Modern JavaScript - From Zero to Junior Specialist">
                Modern JavaScript - From Zero to Junior Specialist
              </Option>
              <Option value="JavaScript Professional - Advanced Concepts">
                JavaScript Professional - Advanced Concepts
              </Option>
              <Option value="UI/UX Design - Complete Guide">
                UI/UX Design - Complete Guide
              </Option>
              <Option value="React Developer - From Beginner to Pro">
                React Developer - From Beginner to Pro
              </Option>
            </Select>
          </Form.Item>
          
          <Form.Item
            name="section"
            label="Section"
            rules={[{ required: true, message: 'Please input section!' }]}
          >
            <Input />
          </Form.Item>
          
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="type"
                label="Lesson Type"
                rules={[{ required: true, message: 'Please select type!' }]}
              >
                <Select>
                  <Option value="video">Video</Option>
                  <Option value="text">Text</Option>
                  <Option value="quiz">Quiz</Option>
                  <Option value="assignment">Assignment</Option>
                </Select>
              </Form.Item>
            </Col>
            
            <Col span={12}>
              <Form.Item
                name="duration"
                label="Duration (seconds)"
                rules={[{ required: true, message: 'Please input duration!' }]}
              >
                <InputNumber min={1} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>
          
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="status"
                label="Status"
                rules={[{ required: true, message: 'Please select status!' }]}
              >
                <Select>
                  <Option value="active">Active</Option>
                  <Option value="inactive">Inactive</Option>
                </Select>
              </Form.Item>
            </Col>
            
            <Col span={12}>
              <Form.Item
                name="isFree"
                label="Free Lesson"
                valuePropName="checked"
              >
                <Switch />
              </Form.Item>
            </Col>
          </Row>
          
          <Form.Item
            name="content"
            label="Content"
          >
            <TextArea rows={4} placeholder="Lesson content or description" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Lessons;