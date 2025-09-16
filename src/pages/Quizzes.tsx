import React, { useState } from 'react';
import { 
  Table, 
  Button, 
  Space, 
  Tag, 
  Modal, 
  Form, 
  Input, 
  InputNumber, 
  message, 
  Typography,
  Card,
  Row,
  Col,
  Switch,
  Select
} from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, EyeOutlined } from '@ant-design/icons';

const { Title } = Typography;
const { Option } = Select;
const { TextArea } = Input;

// Mock data for quizzes
const mockQuizzes = [
  {
    id: 'quiz_001',
    title: 'React Basics Quiz',
    lesson: 'React Components',
    course: 'React Developer - From Beginner to Pro',
    questions: 4,
    passingScore: 70,
    attempts: 124,
    status: 'active',
  },
  {
    id: 'quiz_002',
    title: 'JavaScript Hooks Quiz',
    lesson: 'useState Hook',
    course: 'React Developer - From Beginner to Pro',
    questions: 4,
    passingScore: 75,
    attempts: 89,
    status: 'active',
  },
  {
    id: 'quiz_003',
    title: 'UI/UX Principles Quiz',
    lesson: 'Color Theory',
    course: 'UI/UX Design - Complete Guide',
    questions: 5,
    passingScore: 80,
    attempts: 67,
    status: 'active',
  },
];

const Quizzes: React.FC = () => {
  const [quizzes, setQuizzes] = useState(mockQuizzes);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingQuiz, setEditingQuiz] = useState<any>(null);
  const [form] = Form.useForm();

  const handleAddQuiz = () => {
    setEditingQuiz(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEditQuiz = (quiz: any) => {
    setEditingQuiz(quiz);
    form.setFieldsValue(quiz);
    setIsModalVisible(true);
  };

  const handleDeleteQuiz = (id: string) => {
    Modal.confirm({
      title: 'Confirm Delete',
      content: 'Are you sure you want to delete this quiz?',
      onOk: () => {
        setQuizzes(quizzes.filter(quiz => quiz.id !== id));
        message.success('Quiz deleted successfully');
      },
    });
  };

  const handleModalOk = () => {
    form.validateFields().then(values => {
      if (editingQuiz) {
        // Update existing quiz
        setQuizzes(quizzes.map(quiz => 
          quiz.id === editingQuiz.id ? { ...values, id: editingQuiz.id } : quiz
        ));
        message.success('Quiz updated successfully');
      } else {
        // Add new quiz
        const newQuiz = { ...values, id: `quiz_${quizzes.length + 1}` };
        setQuizzes([...quizzes, newQuiz]);
        message.success('Quiz added successfully');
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
      title: 'Lesson',
      dataIndex: 'lesson',
      key: 'lesson',
    },
    {
      title: 'Course',
      dataIndex: 'course',
      key: 'course',
    },
    {
      title: 'Questions',
      dataIndex: 'questions',
      key: 'questions',
      sorter: (a: any, b: any) => a.questions - b.questions,
    },
    {
      title: 'Passing Score',
      dataIndex: 'passingScore',
      key: 'passingScore',
      sorter: (a: any, b: any) => a.passingScore - b.passingScore,
      render: (score: number) => `${score}%`,
    },
    {
      title: 'Attempts',
      dataIndex: 'attempts',
      key: 'attempts',
      sorter: (a: any, b: any) => a.attempts - b.attempts,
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
      title: 'Actions',
      key: 'actions',
      render: (_: any, record: any) => (
        <Space size="middle">
          <Button 
            icon={<EyeOutlined />} 
            onClick={() => message.info('View quiz details')}
          />
          <Button 
            icon={<EditOutlined />} 
            onClick={() => handleEditQuiz(record)}
          />
          <Button 
            icon={<DeleteOutlined />} 
            danger 
            onClick={() => handleDeleteQuiz(record.id)}
          />
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Row justify="space-between" align="middle" style={{ marginBottom: 24 }}>
        <Col>
          <Title level={2} style={{ margin: 0 }}>Quizzes Management</Title>
        </Col>
        <Col>
          <Button 
            type="primary" 
            icon={<PlusOutlined />} 
            onClick={handleAddQuiz}
          >
            Add Quiz
          </Button>
        </Col>
      </Row>

      <Card>
        <Table 
          dataSource={quizzes} 
          columns={columns} 
          rowKey="id"
          pagination={{ pageSize: 10 }}
        />
      </Card>

      <Modal
        title={editingQuiz ? "Edit Quiz" : "Add New Quiz"}
        visible={isModalVisible}
        onOk={handleModalOk}
        onCancel={handleModalCancel}
        width={600}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="title"
            label="Quiz Title"
            rules={[{ required: true, message: 'Please input quiz title!' }]}
          >
            <Input />
          </Form.Item>
          
          <Form.Item
            name="lesson"
            label="Lesson"
            rules={[{ required: true, message: 'Please select lesson!' }]}
          >
            <Select showSearch>
              <Option value="React Components">React Components</Option>
              <Option value="useState Hook">useState Hook</Option>
              <Option value="Color Theory">Color Theory</Option>
              <Option value="JSX Syntax">JSX Syntax</Option>
            </Select>
          </Form.Item>
          
          <Form.Item
            name="course"
            label="Course"
            rules={[{ required: true, message: 'Please select course!' }]}
          >
            <Select showSearch>
              <Option value="React Developer - From Beginner to Pro">
                React Developer - From Beginner to Pro
              </Option>
              <Option value="Modern JavaScript - From Zero to Junior Specialist">
                Modern JavaScript - From Zero to Junior Specialist
              </Option>
              <Option value="UI/UX Design - Complete Guide">
                UI/UX Design - Complete Guide
              </Option>
            </Select>
          </Form.Item>
          
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="questions"
                label="Number of Questions"
                rules={[{ required: true, message: 'Please input number of questions!' }]}
              >
                <InputNumber min={1} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            
            <Col span={12}>
              <Form.Item
                name="passingScore"
                label="Passing Score (%)"
                rules={[{ required: true, message: 'Please input passing score!' }]}
              >
                <InputNumber min={1} max={100} style={{ width: '100%' }} />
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
          </Row>
          
          <Form.Item
            name="description"
            label="Description"
          >
            <TextArea rows={3} placeholder="Quiz description" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Quizzes;